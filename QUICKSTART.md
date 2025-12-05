# 🚀 Quick Start Guide

## Event Management System

### ✅ Status: Server Running!
The application is currently running at: **http://localhost:3000**

---

## 🎯 Get Started in 3 Steps

### 1️⃣ Open Your Browser
Navigate to: `http://localhost:3000`

### 2️⃣ Login with Demo Credentials

**Try as Admin:**
- Username: `admin`
- Password: `admin123`
- Full system access

**Try as Vendor:**
- Username: `vendor1`
- Password: `vendor123`
- Manage products

**Try as User:**
- Username: `user1`
- Password: `user123`
- Shop and order

### 3️⃣ Explore Features!

---

## 📱 Quick Navigation

### Admin Flow
```
Login → Admin Dashboard → Maintenance → Add Membership → Reports
```

### Vendor Flow
```
Login → Vendor Dashboard → Products → Add Product → View Transactions
```

### User Flow
```
Login → Browse Vendors → Shop Items → Add to Cart → Checkout
```

---

## 🎨 Key Features to Try

### As Admin:
1. Go to **Maintenance** tab
2. Click **Memberships** tab
3. Click "Add Membership"
4. Fill form (all fields mandatory)
5. Select duration: 6 months (default), 1 year, or 2 years
6. Save!

### As Vendor:
1. Click **Add Product**
2. Enter product name and price (mandatory)
3. Add description and image URL (optional)
4. Click "Add Product"
5. View in **Products** section

### As User:
1. Click **Vendors** in menu
2. Click "Shop Items" on any vendor
3. Select quantity from dropdown
4. Click "Add to Cart"
5. Go to **Cart**
6. Update quantity or remove items
7. Click "Proceed to Checkout"
8. Fill details and select payment method (dropdown)
9. Place order!

---

## 🎓 Testing Scenarios

### Scenario 1: Complete Order Flow
1. Login as **User** (user1/user123)
2. Browse vendors
3. Add items to cart
4. Go to Guest List → Add guests
5. Proceed to Checkout
6. Complete order
7. Check Order Status

### Scenario 2: Vendor Management
1. Login as **Vendor** (vendor1/vendor123)
2. Add new products
3. View product list
4. Update or delete products
5. Check transactions

### Scenario 3: Admin Operations
1. Login as **Admin** (admin/admin123)
2. View dashboard statistics
3. Go to Maintenance
4. Add/Update memberships (test radio buttons: 6m/1y/2y)
5. Manage vendors and users
6. Assign membership to vendor
7. View reports and transactions

---

## ✅ Form Validation Tests

### Test Radio Buttons (Only one selectable):
- Go to Login → Select Admin/Vendor/User (only one can be selected)
- Go to Admin → Maintenance → Add Membership → Duration options

### Test Checkboxes (YES if checked):
- Available in various forms throughout the system

### Test Dropdown Menus:
- Cart: Quantity selection (1-10)
- Checkout: Payment method selection
- Products: Category selection

### Test Mandatory Fields:
- Try submitting forms without filling required fields
- System will highlight missing fields in red

---

## 🛠️ Commands

### Stop Server
```bash
Press Ctrl+C in the terminal
```

### Restart Server
```bash
npm start
```

### Development Mode (Auto-restart)
```bash
npm run dev
```

---

## 📞 Quick Reference

| Role   | Username | Password   | Access Level |
|--------|----------|------------|--------------|
| Admin  | admin    | admin123   | Full         |
| Vendor | vendor1  | vendor123  | Products     |
| User   | user1    | user123    | Shopping     |

---

## 🎉 You're All Set!

The Event Management System is fully functional and ready to use!

### Next Steps:
- Explore all three roles
- Test the complete order flow
- Try all CRUD operations
- Check reports and analytics

**Happy Testing! 🎊**
