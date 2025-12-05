# Event Management System

## Folder Structure

```
event-management-system/
│
├── public/                     # Frontend files
│   ├── css/                   # Stylesheets
│   │   ├── style.css         # Main styles
│   │   ├── admin.css         # Admin-specific styles
│   │   ├── vendor.css        # Vendor-specific styles
│   │   └── user.css          # User-specific styles
│   │
│   ├── js/                    # JavaScript files
│   │   ├── auth.js           # Authentication logic
│   │   ├── admin.js          # Admin functionality
│   │   ├── vendor.js         # Vendor functionality
│   │   ├── user.js           # User functionality
│   │   └── common.js         # Shared utilities
│   │
│   ├── images/                # Image assets
│   │
│   ├── index.html             # Landing page
│   ├── login.html             # Login page
│   ├── signup.html            # Signup page
│   │
│   ├── admin/                 # Admin pages
│   │   ├── dashboard.html
│   │   ├── maintenance.html
│   │   ├── reports.html
│   │   └── transactions.html
│   │
│   ├── vendor/                # Vendor pages
│   │   ├── dashboard.html
│   │   ├── products.html
│   │   ├── add-product.html
│   │   └── transactions.html
│   │
│   └── user/                  # User pages
│       ├── dashboard.html
│       ├── vendors.html
│       ├── cart.html
│       ├── guest-list.html
│       ├── order-status.html
│       └── checkout.html
│
├── routes/                     # Backend API routes
│   ├── auth.js                # Authentication routes
│   ├── admin.js               # Admin routes
│   ├── vendor.js              # Vendor routes
│   └── user.js                # User routes
│
├── data/                       # Data storage
│   └── storage.js             # In-memory data store
│
├── middleware/                 # Express middleware
│   └── auth.js                # Authentication middleware
│
├── server.js                   # Main server file
├── package.json                # Dependencies
└── README.md                   # Documentation
```

## Setup Instructions

1. Install dependencies:
   ```
   npm install
   ```

2. Start the server:
   ```
   npm start
   ```

3. Access the application:
   ```
   http://localhost:3000
   ```

## Default Login Credentials

- **Admin:** username: `admin`, password: `admin123`
- **Vendor:** username: `vendor1`, password: `vendor123`
- **User:** username: `user1`, password: `user123`
