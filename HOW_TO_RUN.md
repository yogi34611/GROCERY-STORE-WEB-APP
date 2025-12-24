# 🚀 How to Run the Grocery Delivery Application

## Prerequisites
- Java 17 or higher installed
- Node.js and npm installed
- MySQL Server running on localhost:3306
- MySQL root password: root

---

## 📋 Running the Application

### Option 1: Run Both Servers (Recommended)

Open **TWO separate terminal windows**:

#### Terminal 1 - Backend (Spring Boot):
```bash
cd /Users/desktop/Documents/grocery.api
./desktop
```
✅ Backend will start on: **http://localhost:8080**

#### Terminal 2 - Frontend (React):
```bash
cd /Users/desktop/Documents/grocery.api/frontend
npm start
```
✅ Frontend will start on: **http://localhost:3000**
✅ Browser will automatically open

---

### Option 2: Using Background Process

```bash
# Start backend in background
cd /Users/desktop/Documents/grocery.api
./mvnw spring-boot:run &

# Start frontend in background
cd frontend
npm start &
```

---

## 🛑 How to Stop the Servers

### Stop Backend:
```bash
pkill -f "spring-boot:run"
```

### Stop Frontend:
```bash
# Press Ctrl+C in the terminal where npm start is running
# OR
pkill -f "react-scripts"
```

---

## 🔧 How It Works

### Architecture Overview

```
┌─────────────┐         HTTP          ┌─────────────┐         JDBC         ┌─────────────┐
│             │  ←────────────────→   │             │  ←──────────────→   │             │
│   React     │   API Requests        │  Spring     │   SQL Queries       │   MySQL     │
│  Frontend   │   (Port 3000)         │  Boot API   │                     │  Database   │
│             │                       │ (Port 8080) │                     │ (Port 3306) │
└─────────────┘                       └─────────────┘                     └─────────────┘
```

### Data Flow

1. **Frontend (React - Port 3000)**
   - User Interface
   - Sends HTTP requests to backend API
   - Displays data from backend
   - Handles user interactions

2. **Backend (Spring Boot - Port 8080)**
   - REST API endpoints (/api/*)
   - Business logic
   - Authentication & Authorization
   - Communicates with MySQL database

3. **Database (MySQL - Port 3306)**
   - Stores all data persistently
   - 5 tables: users, products, cart_items, orders, order_items
   - Data survives server restarts

---

## 🔄 Request Flow Example

### User Signs Up:
```
1. User fills signup form → React Frontend
2. Frontend sends POST /api/auth/signup → Spring Boot API
3. Backend validates data and saves to MySQL users table
4. Response sent back to Frontend
5. Success message displayed to user
```

### User Views Products:
```
1. User opens products page → React Frontend
2. Frontend sends GET /api/products → Spring Boot API
3. Backend queries MySQL products table
4. Returns product list with images, prices, ratings
5. Frontend displays products with real images
```

### User Adds to Cart:
```
1. User clicks "Add to Cart" → React Frontend
2. Frontend updates local state (localStorage)
3. When user logs in, cart syncs with backend
4. Backend saves to cart_items table in MySQL
5. Cart persists across sessions
```

---

## 📁 Project Structure

```
grocery.api/
├── src/main/java/com/grocery/          # Backend Java code
│   ├── controller/                     # REST API endpoints
│   ├── entity/                         # Database models
│   ├── repository/                     # Database access layer
│   ├── service/                        # Business logic
│   ├── dao/                            # Data Access Objects
│   ├── dto/                            # Data Transfer Objects
│   └── config/                         # Configuration
├── src/main/resources/
│   └── application.properties          # Database config
└── frontend/
    ├── src/
    │   ├── components/                 # React components
    │   │   └── Navbar.js
    │   ├── pages/                      # Page components
    │   │   ├── Home.js
    │   │   ├── Auth.js
    │   │   ├── Products.js
    │   │   └── Cart.js
    │   ├── services/                   # API integration
    │   │   ├── authService.js
    │   │   ├── productService.js
    │   │   └── cartService.js
    │   └── App.js                      # Main app component
    └── package.json
```

---

## 🔗 API Endpoints

### Authentication:
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Products:
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{category}` - Get products by category

### Cart:
- `GET /api/cart/{userId}` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/{userId}` - Clear cart

### Orders:
- `POST /api/orders` - Create order
- `GET /api/orders/user/{userId}` - Get user's orders

---

## 🎨 Frontend Features

1. **Home Page** - Hero section, featured products, categories
2. **Products Page** - Browse by 9 categories with filters
3. **Login/Signup** - User authentication
4. **Cart** - Shopping cart with quantity management
5. **Real-time Updates** - Data syncs with backend

---

## 💾 Database Tables

### users
- Stores user credentials and profile info
- Email is unique

### products  
- 36 pre-loaded products with images
- Categories: fruits-veggies, dairy, electronics, etc.

### cart_items
- User's shopping cart items
- Links to users and products

### orders
- Order history
- Payment and delivery info

### order_items
- Individual items in each order

---

## 🔐 CORS Configuration

Backend allows requests from `http://localhost:3000`
- Enabled for all API routes
- Supports credentials
- Allows GET, POST, PUT, DELETE methods

---

## 📊 View Data in MySQL Workbench

1. Open MySQL Workbench
2. Connect to localhost
3. Password: root
4. Database: `grocerydb`
5. Browse tables and see real-time data!

---

## 🐛 Troubleshooting

### Backend won't start:
```bash
# Check if MySQL is running
mysql -u root -p

# Check if port 8080 is free
lsof -i :8080
```

### Frontend won't start:
```bash
# Install dependencies
cd frontend
npm install

# Clear cache
npm cache clean --force
```

### Can't connect to backend:
- Verify backend is running on port 8080
- Check CORS configuration in WebConfig.java
- Verify MySQL connection in application.properties

---

## ✨ Quick Start Commands

```bash
# Clone and setup (if needed)
cd /Users/saanjali/Documents/grocery.api

# Terminal 1 - Backend
./mvnw spring-boot:run

# Terminal 2 - Frontend (new terminal)
cd frontend && npm start
```

**Then open:** http://localhost:3000

---

## 📝 Notes

- Data persists in MySQL database
- Frontend uses localStorage for cart before login
- Backend auto-creates database and tables
- 36 products pre-loaded on first run
- Real images from Unsplash CDN
- Prices in Indian Rupees (₹)
