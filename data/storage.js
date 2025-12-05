// In-memory data storage (replace with database in production)
const storage = {
    users: [
        { id: 1, username: 'admin', password: 'admin123', role: 'admin', email: 'admin@event.com', name: 'Admin User' }
    ],
    vendors: [
        { id: 1, username: 'vendor1', password: 'vendor123', role: 'vendor', email: 'vendor@event.com', name: 'Catering Services', category: 'Catering', membershipId: null, membershipStatus: 'inactive' }
    ],
    customers: [
        { id: 1, username: 'user1', password: 'user123', role: 'user', email: 'user@event.com', name: 'John Doe', phone: '1234567890' }
    ],
    memberships: [
        { id: 1, name: 'Basic', duration: '6 months', price: 5000, features: ['Basic Support', 'Product Listing'] },
        { id: 2, name: 'Premium', duration: '1 year', price: 9000, features: ['Priority Support', 'Featured Listing', 'Analytics'] },
        { id: 3, name: 'Enterprise', duration: '2 years', price: 15000, features: ['24/7 Support', 'Premium Placement', 'Advanced Analytics'] }
    ],
    vendorMemberships: [],
    products: [
        { id: 1, vendorId: 1, name: 'Wedding Catering Package', price: 50000, description: 'Full service catering for 100 guests', image: 'catering.jpg', status: 'available' }
    ],
    carts: [],
    orders: [],
    guests: [],
    itemRequests: [],
    transactions: []
};

// Helper functions
const getNextId = (array) => {
    return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
};

// User operations
const addUser = (userData) => {
    const user = { id: getNextId([...storage.users, ...storage.customers, ...storage.vendors]), ...userData };
    if (userData.role === 'vendor') {
        storage.vendors.push(user);
    } else {
        storage.customers.push(user);
    }
    return user;
};

const findUserByUsername = (username) => {
    return [...storage.users, ...storage.vendors, ...storage.customers].find(u => u.username === username);
};

const findUserById = (id) => {
    return [...storage.users, ...storage.vendors, ...storage.customers].find(u => u.id === id);
};

const getAllVendors = () => storage.vendors;
const getAllCustomers = () => storage.customers;
const getAllUsers = () => [...storage.users, ...storage.vendors, ...storage.customers];

const updateUser = (id, data) => {
    let userArray = storage.users;
    let index = userArray.findIndex(u => u.id === id);
    
    if (index === -1) {
        userArray = storage.vendors;
        index = userArray.findIndex(u => u.id === id);
    }
    
    if (index === -1) {
        userArray = storage.customers;
        index = userArray.findIndex(u => u.id === id);
    }
    
    if (index !== -1) {
        userArray[index] = { ...userArray[index], ...data };
        return userArray[index];
    }
    return null;
};

// Membership operations
const addMembership = (membershipData) => {
    const membership = { id: getNextId(storage.memberships), ...membershipData };
    storage.memberships.push(membership);
    return membership;
};

const updateMembership = (id, data) => {
    const index = storage.memberships.findIndex(m => m.id === id);
    if (index !== -1) {
        storage.memberships[index] = { ...storage.memberships[index], ...data };
        return storage.memberships[index];
    }
    return null;
};

const getAllMemberships = () => storage.memberships;

const addVendorMembership = (vendorId, membershipId, data) => {
    const vendorMembership = {
        id: getNextId(storage.vendorMemberships),
        vendorId,
        membershipId,
        ...data,
        startDate: new Date(),
        status: 'active'
    };
    storage.vendorMemberships.push(vendorMembership);
    
    // Update vendor
    const vendor = storage.vendors.find(v => v.id === vendorId);
    if (vendor) {
        vendor.membershipId = membershipId;
        vendor.membershipStatus = 'active';
    }
    
    return vendorMembership;
};

const updateVendorMembership = (id, data) => {
    const index = storage.vendorMemberships.findIndex(vm => vm.id === id);
    if (index !== -1) {
        storage.vendorMemberships[index] = { ...storage.vendorMemberships[index], ...data };
        return storage.vendorMemberships[index];
    }
    return null;
};

const getVendorMemberships = () => storage.vendorMemberships;

// Product operations
const addProduct = (productData) => {
    const product = { id: getNextId(storage.products), ...productData, status: 'available' };
    storage.products.push(product);
    return product;
};

const updateProduct = (id, data) => {
    const index = storage.products.findIndex(p => p.id === id);
    if (index !== -1) {
        storage.products[index] = { ...storage.products[index], ...data };
        return storage.products[index];
    }
    return null;
};

const deleteProduct = (id) => {
    const index = storage.products.findIndex(p => p.id === id);
    if (index !== -1) {
        storage.products.splice(index, 1);
        return true;
    }
    return false;
};

const getProductsByVendor = (vendorId) => storage.products.filter(p => p.vendorId === vendorId);
const getAllProducts = () => storage.products;
const getProductById = (id) => storage.products.find(p => p.id === id);

// Cart operations
const addToCart = (userId, productId, quantity) => {
    const existingItem = storage.carts.find(c => c.userId === userId && c.productId === productId);
    if (existingItem) {
        existingItem.quantity = quantity;
        return existingItem;
    }
    const cartItem = { id: getNextId(storage.carts), userId, productId, quantity };
    storage.carts.push(cartItem);
    return cartItem;
};

const getCartByUser = (userId) => storage.carts.filter(c => c.userId === userId);

const updateCartItem = (id, quantity) => {
    const item = storage.carts.find(c => c.id === id);
    if (item) {
        item.quantity = quantity;
        return item;
    }
    return null;
};

const removeFromCart = (id) => {
    const index = storage.carts.findIndex(c => c.id === id);
    if (index !== -1) {
        storage.carts.splice(index, 1);
        return true;
    }
    return false;
};

const clearCart = (userId) => {
    storage.carts = storage.carts.filter(c => c.userId !== userId);
};

// Order operations
const createOrder = (orderData) => {
    const order = {
        id: getNextId(storage.orders),
        ...orderData,
        orderDate: new Date(),
        status: 'pending'
    };
    storage.orders.push(order);
    
    // Add transaction
    storage.transactions.push({
        id: getNextId(storage.transactions),
        orderId: order.id,
        userId: order.userId,
        amount: order.total,
        date: new Date(),
        type: 'order',
        status: 'completed'
    });
    
    return order;
};

const getOrdersByUser = (userId) => storage.orders.filter(o => o.userId === userId);
const getAllOrders = () => storage.orders;

const updateOrderStatus = (id, status) => {
    const order = storage.orders.find(o => o.id === id);
    if (order) {
        order.status = status;
        return order;
    }
    return null;
};

// Guest operations
const addGuest = (guestData) => {
    const guest = { id: getNextId(storage.guests), ...guestData };
    storage.guests.push(guest);
    return guest;
};

const getGuestsByUser = (userId) => storage.guests.filter(g => g.userId === userId);

const updateGuest = (id, data) => {
    const index = storage.guests.findIndex(g => g.id === id);
    if (index !== -1) {
        storage.guests[index] = { ...storage.guests[index], ...data };
        return storage.guests[index];
    }
    return null;
};

const deleteGuest = (id) => {
    const index = storage.guests.findIndex(g => g.id === id);
    if (index !== -1) {
        storage.guests.splice(index, 1);
        return true;
    }
    return false;
};

// Item request operations
const addItemRequest = (requestData) => {
    const request = {
        id: getNextId(storage.itemRequests),
        ...requestData,
        date: new Date(),
        status: 'pending'
    };
    storage.itemRequests.push(request);
    return request;
};

const getItemRequestsByVendor = (vendorId) => storage.itemRequests.filter(r => r.vendorId === vendorId);
const getAllItemRequests = () => storage.itemRequests;

const updateItemRequest = (id, status) => {
    const request = storage.itemRequests.find(r => r.id === id);
    if (request) {
        request.status = status;
        return request;
    }
    return null;
};

// Transaction operations
const getAllTransactions = () => storage.transactions;

module.exports = {
    storage,
    addUser,
    findUserByUsername,
    findUserById,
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
    addProduct,
    updateProduct,
    deleteProduct,
    getProductsByVendor,
    getAllProducts,
    getProductById,
    addToCart,
    getCartByUser,
    updateCartItem,
    removeFromCart,
    clearCart,
    createOrder,
    getOrdersByUser,
    getAllOrders,
    updateOrderStatus,
    addGuest,
    getGuestsByUser,
    updateGuest,
    deleteGuest,
    addItemRequest,
    getItemRequestsByVendor,
    getAllItemRequests,
    updateItemRequest,
    getAllTransactions
};
