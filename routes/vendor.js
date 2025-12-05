const express = require('express');
const router = express.Router();
const {
    addProduct,
    updateProduct,
    deleteProduct,
    getProductsByVendor,
    getItemRequestsByVendor,
    updateItemRequest,
    getAllOrders
} = require('../data/storage');

// Middleware to check vendor role
const requireVendor = (req, res, next) => {
    if (!req.session.userId || req.session.role !== 'vendor') {
        return res.status(403).json({ success: false, message: 'Vendor access required' });
    }
    next();
};

router.use(requireVendor);

// Get vendor products
router.get('/products', (req, res) => {
    const products = getProductsByVendor(req.session.userId);
    res.json({ success: true, products });
});

// Add product
router.post('/products', (req, res) => {
    const { name, price, description, image } = req.body;
    
    if (!name || !price) {
        return res.status(400).json({ success: false, message: 'Product name and price are required' });
    }
    
    const product = addProduct({
        vendorId: req.session.userId,
        name,
        price: parseFloat(price),
        description: description || '',
        image: image || 'default-product.jpg'
    });
    
    res.json({ success: true, message: 'Product added successfully', product });
});

// Update product
router.put('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updated = updateProduct(id, req.body);
    
    if (updated) {
        res.json({ success: true, message: 'Product updated successfully', product: updated });
    } else {
        res.status(404).json({ success: false, message: 'Product not found' });
    }
});

// Delete product
router.delete('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = deleteProduct(id);
    
    if (deleted) {
        res.json({ success: true, message: 'Product deleted successfully' });
    } else {
        res.status(404).json({ success: false, message: 'Product not found' });
    }
});

// Get item requests for vendor
router.get('/item-requests', (req, res) => {
    const requests = getItemRequestsByVendor(req.session.userId);
    res.json({ success: true, requests });
});

// Update item request status
router.put('/item-requests/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    
    const updated = updateItemRequest(id, status);
    
    if (updated) {
        res.json({ success: true, message: 'Request updated successfully', request: updated });
    } else {
        res.status(404).json({ success: false, message: 'Request not found' });
    }
});

// Get vendor transactions (orders containing vendor's products)
router.get('/transactions', (req, res) => {
    const orders = getAllOrders();
    const vendorOrders = orders.filter(order => 
        order.items && order.items.some(item => item.vendorId === req.session.userId)
    );
    res.json({ success: true, transactions: vendorOrders });
});

module.exports = router;
