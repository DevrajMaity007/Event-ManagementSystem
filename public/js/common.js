// Common utility functions

// API request helper
async function apiRequest(url, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };
    
    if (data && method !== 'GET') {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(url, options);
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, message: 'Network error occurred' };
    }
}

// Show alert message
function showAlert(message, type = 'success') {
    const alertDiv = document.getElementById('alert') || createAlertDiv();
    alertDiv.className = `alert alert-${type === 'error' ? 'error' : type} show`;
    alertDiv.textContent = message;
    
    setTimeout(() => {
        alertDiv.classList.remove('show');
    }, 3000);
}

function createAlertDiv() {
    const alertDiv = document.createElement('div');
    alertDiv.id = 'alert';
    document.body.insertBefore(alertDiv, document.body.firstChild);
    return alertDiv;
}

// Check session
async function checkSession() {
    const result = await apiRequest('/api/auth/session');
    return result;
}

// Logout function
async function logout() {
    const result = await apiRequest('/api/auth/logout', 'POST');
    if (result.success) {
        window.location.href = '/';
    }
}

// Format currency
function formatCurrency(amount) {
    return '₹' + parseFloat(amount).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate form
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = 'var(--danger-color)';
            isValid = false;
        } else {
            input.style.borderColor = 'var(--border-color)';
        }
    });
    
    return isValid;
}

// Show/hide loading spinner
function showLoading() {
    const spinner = document.getElementById('spinner') || createSpinner();
    spinner.style.display = 'block';
}

function hideLoading() {
    const spinner = document.getElementById('spinner');
    if (spinner) {
        spinner.style.display = 'none';
    }
}

function createSpinner() {
    const spinner = document.createElement('div');
    spinner.id = 'spinner';
    spinner.className = 'spinner';
    spinner.style.display = 'none';
    document.body.appendChild(spinner);
    return spinner;
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

// Confirm action
function confirmAction(message) {
    return confirm(message);
}

// Redirect based on role
function redirectToDashboard(role) {
    switch(role) {
        case 'admin':
            window.location.href = '/admin/dashboard.html';
            break;
        case 'vendor':
            window.location.href = '/vendor/dashboard.html';
            break;
        case 'user':
            window.location.href = '/user/dashboard.html';
            break;
        default:
            window.location.href = '/';
    }
}

// Initialize navigation
function initNavigation(role) {
    const navLinks = {
        admin: [
            { text: 'Dashboard', href: '/admin/dashboard.html' },
            { text: 'Maintenance', href: '/admin/maintenance.html' },
            { text: 'Reports', href: '/admin/reports.html' },
            { text: 'Transactions', href: '/admin/transactions.html' }
        ],
        vendor: [
            { text: 'Dashboard', href: '/vendor/dashboard.html' },
            { text: 'Products', href: '/vendor/products.html' },
            { text: 'Add Product', href: '/vendor/add-product.html' },
            { text: 'Transactions', href: '/vendor/transactions.html' }
        ],
        user: [
            { text: 'Dashboard', href: '/user/dashboard.html' },
            { text: 'Vendors', href: '/user/vendors.html' },
            { text: 'Cart', href: '/user/cart.html' },
            { text: 'Guest List', href: '/user/guest-list.html' },
            { text: 'Orders', href: '/user/order-status.html' }
        ]
    };
    
    const nav = document.querySelector('header nav ul');
    if (nav && navLinks[role]) {
        nav.innerHTML = navLinks[role].map(link => 
            `<li><a href="${link.href}">${link.text}</a></li>`
        ).join('');
        nav.innerHTML += '<li><a href="#" onclick="logout()">Logout</a></li>';
    }
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        apiRequest,
        showAlert,
        checkSession,
        logout,
        formatCurrency,
        formatDate,
        validateEmail,
        validateForm,
        showLoading,
        hideLoading,
        openModal,
        closeModal,
        confirmAction,
        redirectToDashboard,
        initNavigation
    };
}
