const express = require('express');
const router = express.Router();
const { findUserByUsername, addUser } = require('../data/storage');

// Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Username and password are required' });
    }
    
    const user = findUserByUsername(username);
    
    if (!user || user.password !== password) {
        return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
    
    // Set session
    req.session.userId = user.id;
    req.session.username = user.username;
    req.session.role = user.role;
    req.session.name = user.name;
    
    res.json({
        success: true,
        message: 'Login successful',
        user: {
            id: user.id,
            username: user.username,
            role: user.role,
            name: user.name
        }
    });
});

// Signup
router.post('/signup', (req, res) => {
    const { username, password, email, name, role, phone, category } = req.body;
    
    // Validation
    if (!username || !password || !email || !name || !role) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    
    if (role !== 'user' && role !== 'vendor') {
        return res.status(400).json({ success: false, message: 'Invalid role' });
    }
    
    // Check if username already exists
    if (findUserByUsername(username)) {
        return res.status(400).json({ success: false, message: 'Username already exists' });
    }
    
    const userData = {
        username,
        password,
        email,
        name,
        role
    };
    
    if (role === 'user' && phone) {
        userData.phone = phone;
    }
    
    if (role === 'vendor') {
        userData.category = category || 'General';
        userData.membershipId = null;
        userData.membershipStatus = 'inactive';
    }
    
    const newUser = addUser(userData);
    
    res.json({
        success: true,
        message: 'Registration successful',
        user: {
            id: newUser.id,
            username: newUser.username,
            role: newUser.role
        }
    });
});

// Check session
router.get('/session', (req, res) => {
    if (req.session.userId) {
        res.json({
            loggedIn: true,
            user: {
                id: req.session.userId,
                username: req.session.username,
                role: req.session.role,
                name: req.session.name
            }
        });
    } else {
        res.json({ loggedIn: false });
    }
});

// Logout
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Logout failed' });
        }
        res.json({ success: true, message: 'Logout successful' });
    });
});

module.exports = router;
