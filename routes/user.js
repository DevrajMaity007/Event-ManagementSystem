const express = require('express');
const router = express.Router();
const {
    getAllVendors,
    getAllProducts,
    getProductById,
    addToCart,
    getCartByUser,
    updateCartItem,
    removeFromCart,
    clearCart,
    createOrder,
    getOrdersByUser,
    addGuest,
    getGuestsByUser,
    updateGuest,
    deleteGuest,
    addItemRequest
} = require('../data/storage');

// Middleware to check user role
const requireUser = (req, res, next) => {
    if (!req.session.userId || req.session.role !== 'user') {
        return res.status(403).json({ success: false, message: 'User access required' });
    }
    next();
};

router.use(requireUser);

// Get all vendors
router.get('/vendors', (req, res) => {
    const vendors = getAllVendors();
    res.json({ success: true, vendors });
});

// Get all products
router.get('/products', (req, res) => {
    const products = getAllProducts();
    res.json({ success: true, products });
});

// Get products by vendor
router.get('/vendors/:vendorId/products', (req, res) => {
    const vendorId = parseInt(req.params.vendorId);
    const products = getAllProducts().filter(p => p.vendorId === vendorId);
    res.json({ success: true, products });
});

// Add to cart
router.post('/cart', (req, res) => {
    const { productId, quantity } = req.body;
    
    if (!productId || !quantity) {
        return res.status(400).json({ success: false, message: 'Product ID and quantity are required' });
    }
    
    const product = getProductById(productId);
    if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    const cartItem = addToCart(req.session.userId, productId, parseInt(quantity));
    res.json({ success: true, message: 'Item added to cart', cartItem });
});

// Get cart
router.get('/cart', (req, res) => {
    const cartItems = getCartByUser(req.session.userId);
    const cartWithDetails = cartItems.map(item => {
        const product = getProductById(item.productId);
        return {
            ...item,
            product
        };
    });
    res.json({ success: true, cart: cartWithDetails });
});

// Update cart item
router.put('/cart/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { quantity } = req.body;
    
    const updated = updateCartItem(id, parseInt(quantity));
    
    if (updated) {
        res.json({ success: true, message: 'Cart updated', cartItem: updated });
    } else {
        res.status(404).json({ success: false, message: 'Cart item not found' });
    }
});

// Remove from cart
router.delete('/cart/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const removed = removeFromCart(id);
    
    if (removed) {
        res.json({ success: true, message: 'Item removed from cart' });
    } else {
        res.status(404).json({ success: false, message: 'Cart item not found' });
    }
});

// Clear cart
router.delete('/cart', (req, res) => {
    clearCart(req.session.userId);
    res.json({ success: true, message: 'Cart cleared' });
});

// Create order (checkout)
router.post('/orders', (req, res) => {
    const { items, paymentMethod, total, address } = req.body;
    
    if (!items || !paymentMethod || !total) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    
    const order = createOrder({
        userId: req.session.userId,
        items,
        paymentMethod,
        total: parseFloat(total),
        address: address || ''
    });
    
    // Clear cart after order
    clearCart(req.session.userId);
    
    res.json({ success: true, message: 'Order placed successfully', order });
});

// Get user orders
router.get('/orders', (req, res) => {
    const orders = getOrdersByUser(req.session.userId);
    res.json({ success: true, orders });
});

// Guest list operations
router.get('/guests', (req, res) => {
    const guests = getGuestsByUser(req.session.userId);
    res.json({ success: true, guests });
});

router.post('/guests', (req, res) => {
    const { name, email, phone, relation } = req.body;
    
    if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Name and email are required' });
    }
    
    const guest = addGuest({
        userId: req.session.userId,
        name,
        email,
        phone: phone || '',
        relation: relation || ''
    });
    
    res.json({ success: true, message: 'Guest added successfully', guest });
});

router.put('/guests/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updated = updateGuest(id, req.body);
    
    if (updated) {
        res.json({ success: true, message: 'Guest updated successfully', guest: updated });
    } else {
        res.status(404).json({ success: false, message: 'Guest not found' });
    }
});

router.delete('/guests/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = deleteGuest(id);
    
    if (deleted) {
        res.json({ success: true, message: 'Guest deleted successfully' });
    } else {
        res.status(404).json({ success: false, message: 'Guest not found' });
    }
});

// Request item from vendor
router.post('/item-requests', (req, res) => {
    const { vendorId, itemName, description } = req.body;
    
    if (!vendorId || !itemName) {
        return res.status(400).json({ success: false, message: 'Vendor and item name are required' });
    }
    
    const request = addItemRequest({
        userId: req.session.userId,
        vendorId,
        itemName,
        description: description || ''
    });
    
    res.json({ success: true, message: 'Item request sent successfully', request });
});

// Get reports (users can view their own transaction reports)
router.get('/reports', (req, res) => {
    const orders = getOrdersByUser(req.session.userId);
    const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
    
    res.json({
        success: true,
        report: {
            totalOrders: orders.length,
            totalSpent,
            orders
        }
    });
});

module.exports = router;
