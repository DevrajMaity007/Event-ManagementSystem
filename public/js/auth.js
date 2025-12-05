// Authentication logic

let selectedRole = 'admin';

// Select role for login
function selectRole(role) {
    selectedRole = role;
    const buttons = document.querySelectorAll('.role-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Handle login
async function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (!username || !password) {
        showAlert('Please fill in all fields', 'error');
        return;
    }
    
    showLoading();
    
    const result = await apiRequest('/api/auth/login', 'POST', {
        username,
        password
    });
    
    hideLoading();
    
    if (result.success) {
        showAlert('Login successful! Redirecting...', 'success');
        
        // Redirect based on role
        setTimeout(() => {
            redirectToDashboard(result.user.role);
        }, 1000);
    } else {
        showAlert(result.message || 'Login failed', 'error');
    }
}

// Handle signup
async function handleSignup(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password'),
        role: formData.get('role')
    };
    
    // Add role-specific fields
    if (data.role === 'vendor') {
        data.category = formData.get('category');
    } else {
        data.phone = formData.get('phone');
    }
    
    // Validation
    if (!data.name || !data.username || !data.email || !data.password) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    if (!validateEmail(data.email)) {
        showAlert('Please enter a valid email address', 'error');
        return;
    }
    
    if (data.password.length < 6) {
        showAlert('Password must be at least 6 characters', 'error');
        return;
    }
    
    showLoading();
    
    const result = await apiRequest('/api/auth/signup', 'POST', data);
    
    hideLoading();
    
    if (result.success) {
        showAlert('Registration successful! Redirecting to login...', 'success');
        
        setTimeout(() => {
            window.location.href = '/login.html';
        }, 2000);
    } else {
        showAlert(result.message || 'Registration failed', 'error');
    }
}

// Check authentication on protected pages
async function requireAuth(allowedRole = null) {
    const result = await checkSession();
    
    if (!result.loggedIn) {
        window.location.href = '/login.html';
        return null;
    }
    
    if (allowedRole && result.user.role !== allowedRole) {
        showAlert('Access denied', 'error');
        setTimeout(() => {
            redirectToDashboard(result.user.role);
        }, 1000);
        return null;
    }
    
    return result.user;
}
