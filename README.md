# 🛒 ShopEase - Full Stack E-Commerce Platform

A complete, production-ready e-commerce platform built with the **MERN stack** (MongoDB, Express, React, Node.js) with JWT authentication.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router, Axios, React Toastify |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Styling | Custom CSS with CSS Variables |

---

## ✨ Features

### 🛍️ Customer Features
- Browse products with search, category filters, and sorting
- Product detail page with reviews and ratings
- Shopping cart (add, update, remove items)
- Secure checkout with shipping address and payment method
- Order tracking with status timeline
- User profile management
- Change password functionality

### ⚙️ Admin Features
- Admin dashboard with revenue/orders overview
- Add, view, and delete products
- Manage and update order statuses
- View all registered users

### 🔐 Security
- JWT-based authentication (30-day tokens)
- Password hashing with bcryptjs (12 salt rounds)
- Protected routes (private + admin)
- CORS configuration

---

## 📁 Project Structure

```
ecommerce/
├── backend/
│   ├── controllers/        # Business logic
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── cartController.js
│   │   └── userController.js
│   ├── models/             # MongoDB schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT protect + admin guard
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── cartRoutes.js
│   │   └── userRoutes.js
│   ├── server.js           # Express entry point
│   ├── seeder.js           # Database seeder with sample data
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js + Navbar.css
    │   │   ├── Footer.js
    │   │   ├── ProductCard.js
    │   │   ├── PrivateRoute.js
    │   │   └── AdminRoute.js
    │   ├── context/
    │   │   ├── AuthContext.js   # Login state + JWT storage
    │   │   └── CartContext.js   # Cart state management
    │   ├── pages/
    │   │   ├── HomePage.js + HomePage.css
    │   │   ├── ProductsPage.js  # Filter, search, pagination
    │   │   ├── ProductDetailPage.js
    │   │   ├── CartPage.js
    │   │   ├── CheckoutPage.js
    │   │   ├── LoginPage.js
    │   │   ├── RegisterPage.js
    │   │   ├── ProfilePage.js
    │   │   ├── OrdersPage.js
    │   │   ├── OrderDetailPage.js
    │   │   └── AdminDashboard.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v16+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier)
- npm or yarn

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ecommerce-mern.git
cd ecommerce-mern
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_key_here_make_it_long
NODE_ENV=development
```

> **For MongoDB Atlas:** Replace `MONGO_URI` with your Atlas connection string.

Seed the database with sample products:

```bash
node seeder.js
```

Start the backend server:

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

> The `proxy` in `package.json` forwards API requests to the backend automatically.

---

## 🔑 Demo Credentials

After running the seeder:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@ecommerce.com | admin123 |
| User | user@ecommerce.com | user123 |

---

## 📡 API Endpoints

### Auth
| Method | Route | Access |
|--------|-------|--------|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Private |

### Products
| Method | Route | Access |
|--------|-------|--------|
| GET | `/api/products` | Public |
| GET | `/api/products/featured` | Public |
| GET | `/api/products/:id` | Public |
| POST | `/api/products` | Admin |
| PUT | `/api/products/:id` | Admin |
| DELETE | `/api/products/:id` | Admin |
| POST | `/api/products/:id/reviews` | Private |

### Cart
| Method | Route | Access |
|--------|-------|--------|
| GET | `/api/cart` | Private |
| POST | `/api/cart` | Private |
| PUT | `/api/cart/:productId` | Private |
| DELETE | `/api/cart/:productId` | Private |
| DELETE | `/api/cart/clear` | Private |

### Orders
| Method | Route | Access |
|--------|-------|--------|
| POST | `/api/orders` | Private |
| GET | `/api/orders/myorders` | Private |
| GET | `/api/orders/:id` | Private |
| GET | `/api/orders` | Admin |
| PUT | `/api/orders/:id/status` | Admin |

### Users
| Method | Route | Access |
|--------|-------|--------|
| GET | `/api/users/profile` | Private |
| PUT | `/api/users/profile` | Private |
| PUT | `/api/users/change-password` | Private |
| GET | `/api/users` | Admin |
| DELETE | `/api/users/:id` | Admin |

---

## 🌐 Deployment

### Deploy Backend (Render / Railway)
1. Push code to GitHub
2. Create a new Web Service on Render
3. Set environment variables (`MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`)
4. Build command: `npm install`
5. Start command: `node server.js`

### Deploy Frontend (Vercel / Netlify)
1. Update `package.json` proxy or use an `.env` file with `REACT_APP_API_URL`
2. Build: `npm run build`
3. Deploy the `build/` folder

---

## 👨‍💻 Built By

**Divyanshu Gupta**  
B.Tech Computer Science — JIIT 2026  
[LinkedIn](https://www.linkedin.com/in/divyanshu-gupta-7b611b2a7/) | [GitHub](https://github.com/Divyanshug17)
