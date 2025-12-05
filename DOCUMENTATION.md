# Event Management System - Complete Documentation

## 📁 Project Structure

```
s:\pro\
├── server.js                    # Main server file
├── package.json                 # Dependencies
├── README.md                    # Project overview
├── .gitignore                   # Git ignore file
│
├── data/
│   └── storage.js              # In-memory database
│
├── routes/
│   ├── auth.js                 # Authentication routes
│   ├── admin.js                # Admin API routes
│   ├── vendor.js               # Vendor API routes
│   └── user.js                 # User API routes
│
└── public/
    ├── index.html              # Landing page
    ├── login.html              # Login page
    ├── signup.html             # Registration page
    │
    ├── css/
    │   └── style.css           # Main stylesheet
    │
    ├── js/
    │   ├── common.js           # Utility functions
    │   ├── auth.js             # Authentication logic
    │   └── admin.js            # Admin functions
    │
    ├── images/                  # Image assets
    │
    ├── admin/                   # Admin pages
    │   ├── dashboard.html      # Admin dashboard
    │   ├── maintenance.html    # Maintenance module
    │   ├── reports.html        # Reports
    │   └── transactions.html   # Transactions
    │
    ├── vendor/                  # Vendor pages
    │   ├── dashboard.html      # Vendor dashboard
    │   ├── products.html       # Product management
    │   ├── add-product.html    # Add products
    │   └── transactions.html   # Vendor transactions
    │
    └── user/                    # User pages
        ├── dashboard.html      # User dashboard
        ├── vendors.html        # Browse vendors
        ├── cart.html           # Shopping cart
        ├── guest-list.html     # Guest management
        ├── order-status.html   # Order tracking
        └── checkout.html       # Checkout page
```

## 🚀 Installation & Setup

### 1. Install Dependencies
```bash
cd s:\pro
npm install
```

### 2. Start the Server
```bash
npm start
```

### 3. Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## 👥 Default Login Credentials

### Admin Login
- **Username:** admin
- **Password:** admin123
- **Access:** Full system control, maintenance, reports, transactions

### Vendor Login
- **Username:** vendor1
- **Password:** vendor123
- **Access:** Product management, view transactions, handle requests

### User Login
- **Username:** user1
- **Password:** user123
- **Access:** Browse vendors, shopping cart, guest list, orders

## 📋 Features by Role

### 🔴 Admin Features
1. **Dashboard**
   - View total vendors, users, orders, and revenue
   - Quick access to all modules

2. **Maintenance Module**
   - **Memberships:** Add/Update membership plans
     - Duration: 6 months (default), 1 year, 2 years
     - Set price and features
   - **Vendors:** View and manage vendor details
   - **Users:** View and manage user accounts
   - **Vendor Memberships:** 
     - Assign memberships to vendors
     - Extend membership (default 6 months)
     - Cancel memberships

3. **Reports**
   - Total transactions
   - Revenue summary
   - Vendor activity

4. **Transactions**
   - View all orders
   - Monitor payment status

### 🟢 Vendor Features
1. **Dashboard**
   - Product count
   - Item requests
   - Order summary

2. **Your Products**
   - View product list
   - Update/Delete items
   - Product status

3. **Add Product**
   - Product Name (mandatory)
   - Price (mandatory)
   - Description
   - Image URL

4. **Transactions**
   - View item requests from users
   - View orders containing vendor's products
   - Product status updates

### 🔵 User Features
1. **Dashboard**
   - Cart item count
   - Total orders
   - Guest list count

2. **Vendor List**
   - Browse vendors by category (Catering, Florist, Lighting, Decoration, etc.)
   - Shop items from each vendor

3. **Shopping Cart**
   - View selected products
   - Update quantity (dropdown: 1-10)
   - Remove items
   - Delete All button
   - Grand Total display
   - Proceed to Checkout

4. **Guest List**
   - Add guest details (Name, Email, Phone, Relation)
   - Update guest info
   - Delete guest

5. **Order Status**
   - Track order status
   - View order history

6. **Checkout**
   - User details form
   - Payment method (dropdown):
     - Credit Card
     - Debit Card
     - Net Banking
     - UPI
     - Cash on Delivery
   - Address field
   - Place order

7. **Request Item**
   - Request unavailable items from vendors

8. **Reports** (User access to own data)
   - View personal order history
   - Total spending

## ✅ Form Validations

### Authentication
- All fields mandatory in login/signup
- Password masking (type="password")
- Email validation
- Username uniqueness check

### Membership Forms
- All fields mandatory
- Duration: Radio buttons (only one selectable)
  - 6 months (default selected)
  - 1 year
  - 2 years

### Product Forms
- Product name: Required
- Price: Required, minimum 0
- Description: Optional
- Image: Optional

### Cart Operations
- Quantity: Dropdown selection
- Validation before checkout

### Checkout
- All user details required
- Payment method: Dropdown (mandatory)
- Address: Optional

## 🔐 Session Management

- Secure session handling using express-session
- 1-hour session timeout
- Automatic role-based redirects
- Logout clears session completely

## 🔄 Application Flow

```
START → INDEX PAGE
           ↓
       LOGIN PAGE (Select Role: Admin/Vendor/User)
           ↓
    ┌──────┴──────┬──────────┬────────┐
    ↓             ↓          ↓        ↓
  ADMIN        VENDOR       USER   LOGOUT
    ↓             ↓          ↓
Maintenance   Products   Vendors
    ↓             ↓          ↓
Reports      Add Item    Cart
    ↓             ↓          ↓
Transactions Requests  Guest List
                 ↓          ↓
            Transactions Orders
                          ↓
                      Checkout
```

## 🎨 UI/UX Features

### Radio Buttons
- Only one option selectable at a time
- Used for: Role selection, membership duration

### Checkboxes
- Checked = YES
- Used for: Feature selection, terms acceptance

### Dropdown Menus
- Quantity selection (1-10)
- Payment methods
- Vendor categories
- Membership plans

### Form Styling
- Clean, modern design
- Responsive layout
- Error highlighting
- Success/Error alerts

## 🛠️ Technical Stack

- **Backend:** Node.js, Express.js
- **Session:** express-session
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Storage:** In-memory (can be replaced with database)
- **Architecture:** RESTful API

## 📡 API Endpoints

### Authentication
- POST `/api/auth/login` - User login
- POST `/api/auth/signup` - User registration
- GET `/api/auth/session` - Check session
- POST `/api/auth/logout` - Logout

### Admin
- GET `/api/admin/vendors` - Get all vendors
- GET `/api/admin/users` - Get all users
- GET `/api/admin/memberships` - Get memberships
- POST `/api/admin/memberships` - Add membership
- PUT `/api/admin/memberships/:id` - Update membership
- POST `/api/admin/vendor-memberships` - Assign membership
- PUT `/api/admin/vendor-memberships/:id` - Update vendor membership
- GET `/api/admin/reports` - Get reports
- GET `/api/admin/transactions` - Get transactions
- GET `/api/admin/orders` - Get all orders

### Vendor
- GET `/api/vendor/products` - Get vendor products
- POST `/api/vendor/products` - Add product
- PUT `/api/vendor/products/:id` - Update product
- DELETE `/api/vendor/products/:id` - Delete product
- GET `/api/vendor/item-requests` - Get item requests
- GET `/api/vendor/transactions` - Get transactions

### User
- GET `/api/user/vendors` - Get all vendors
- GET `/api/user/products` - Get all products
- GET `/api/user/vendors/:id/products` - Get vendor products
- POST `/api/user/cart` - Add to cart
- GET `/api/user/cart` - Get cart
- PUT `/api/user/cart/:id` - Update cart item
- DELETE `/api/user/cart/:id` - Remove from cart
- DELETE `/api/user/cart` - Clear cart
- POST `/api/user/orders` - Create order
- GET `/api/user/orders` - Get user orders
- GET `/api/user/guests` - Get guests
- POST `/api/user/guests` - Add guest
- PUT `/api/user/guests/:id` - Update guest
- DELETE `/api/user/guests/:id` - Delete guest
- POST `/api/user/item-requests` - Request item
- GET `/api/user/reports` - Get user reports

## 🎯 Key Requirements Implemented

✅ Three login roles with distinct permissions
✅ Admin-only maintenance access
✅ Vendor product management
✅ User shopping experience
✅ Session management with auto-redirect
✅ Form validations (all mandatory fields)
✅ Radio buttons for exclusive selection
✅ Checkbox functionality
✅ Dropdown menus for selections
✅ Membership management (6m/1y/2y)
✅ Default 6 months selection
✅ Cart with quantity update/delete
✅ Guest list management
✅ Order tracking
✅ Payment method selection
✅ Reports module
✅ Transaction viewing
✅ Item request system
✅ Password masking

## 🔧 Customization

### Adding a Database
Replace `data/storage.js` with database operations:
- MongoDB with Mongoose
- PostgreSQL with Sequelize
- MySQL with mysql2

### Adding File Upload
Install multer:
```bash
npm install multer
```

### Adding Email Notifications
Install nodemailer:
```bash
npm install nodemailer
```

## 📝 Notes

- Data is stored in memory (resets on server restart)
- For production, implement a proper database
- Add SSL/TLS for secure connections
- Implement password hashing (bcrypt)
- Add CSRF protection
- Implement rate limiting
- Add input sanitization

## 🎉 Success!

Your Event Management System is now running at:
**http://localhost:3000**

Happy event managing! 🎊
