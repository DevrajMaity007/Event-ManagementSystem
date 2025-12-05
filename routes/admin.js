const express = require('express');
const router = express.Router();
const {
    getAllVendors,
    getAllCustomers,
    getAllUsers,
    updateUser,
    addMembership,
    updateMembership,
    getAllMemberships,
    addVendorMembership,
    updateVendorMembership,
    getVendorMemberships,
    getAllTransactions,
    getAllOrders,
    getAllProducts
} = require('../data/storage');

// Middleware to check admin role
const requireAdmin = (req, res, next) => {
    if (!req.session.userId || req.session.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Admin access required' });
    }
    next();
};

router.use(requireAdmin);

// Get all vendors
router.get('/vendors', (req, res) => {
    const vendors = getAllVendors();
    res.json({ success: true, vendors });
});

// Get all users
router.get('/users', (req, res) => {
    const users = getAllCustomers();
    res.json({ success: true, users });
});

// Update user details
router.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updated = updateUser(id, req.body);
    
    if (updated) {
        res.json({ success: true, message: 'User updated successfully', user: updated });
    } else {
        res.status(404).json({ success: false, message: 'User not found' });
    }
});

// Update vendor details
router.put('/vendors/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updated = updateUser(id, req.body);
    
    if (updated) {
        res.json({ success: true, message: 'Vendor updated successfully', vendor: updated });
    } else {
        res.status(404).json({ success: false, message: 'Vendor not found' });
    }
});

// Get all memberships
router.get('/memberships', (req, res) => {
    const memberships = getAllMemberships();
    res.json({ success: true, memberships });
});

// Add membership
router.post('/memberships', (req, res) => {
    const { name, duration, price, features } = req.body;
    
    if (!name || !duration || !price) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    
    const membership = addMembership({ name, duration, price, features: features || [] });
    res.json({ success: true, message: 'Membership added successfully', membership });
});

// Update membership
router.put('/memberships/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updated = updateMembership(id, req.body);
    
    if (updated) {
        res.json({ success: true, message: 'Membership updated successfully', membership: updated });
    } else {
        res.status(404).json({ success: false, message: 'Membership not found' });
    }
});

// Get vendor memberships
router.get('/vendor-memberships', (req, res) => {
    const vendorMemberships = getVendorMemberships();
    res.json({ success: true, vendorMemberships });
});

// Add vendor membership
router.post('/vendor-memberships', (req, res) => {
    const { vendorId, membershipId, membershipNumber } = req.body;
    
    if (!vendorId || !membershipId || !membershipNumber) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    
    const vendorMembership = addVendorMembership(vendorId, membershipId, { membershipNumber });
    res.json({ success: true, message: 'Vendor membership added successfully', vendorMembership });
});

// Update vendor membership (extend or cancel)
router.put('/vendor-memberships/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updated = updateVendorMembership(id, req.body);
    
    if (updated) {
        res.json({ success: true, message: 'Vendor membership updated successfully', vendorMembership: updated });
    } else {
        res.status(404).json({ success: false, message: 'Vendor membership not found' });
    }
});

// Get all transactions
router.get('/transactions', (req, res) => {
    const transactions = getAllTransactions();
    res.json({ success: true, transactions });
});

// Get all orders
router.get('/orders', (req, res) => {
    const orders = getAllOrders();
    res.json({ success: true, orders });
});

// Get reports data
router.get('/reports', (req, res) => {
    const transactions = getAllTransactions();
    const orders = getAllOrders();
    const vendors = getAllVendors();
    const users = getAllCustomers();
    const products = getAllProducts();
    
    res.json({
        success: true,
        report: {
            totalTransactions: transactions.length,
            totalOrders: orders.length,
            totalVendors: vendors.length,
            totalUsers: users.length,
            totalProducts: products.length,
            totalRevenue: transactions.reduce((sum, t) => sum + t.amount, 0)
        }
    });
});

module.exports = router;
