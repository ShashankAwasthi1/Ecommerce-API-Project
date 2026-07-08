OVERVIEW:-----
This project is a RESTful E-commerce Backend API built using Node.js, Express.js, and MongoDB. It provides the core backend functionalities required for an online shopping platform, including user authentication, product management, shopping cart operations, and order processing.

The API follows RESTful principles and demonstrates how modern e-commerce applications manage products, customers, carts, and orders through a secure and scalable backend architecture.

FEATURES:-----
User Registration & Login
JWT-based Authentication
Product Management (CRUD)
Shopping Cart Management
Order Creation & Tracking
Protected Routes
Input Validation
Centralized Error Handling
Consistent API Responses
MongoDB Data Persistence
RESTful API Design

TECH STACK:-----
Node.js
Express.js
MongoDB
Mongoose
JWT (jsonwebtoken)
bcryptjs
dotenv
CORS
Helmet

PROJECT STRUCTURE:-----
config/
controllers/
middlewares/
models/
routes/
utils/
server.js
app.js

API ENDPOINTS:-----
Authentication
Method	Endpoint	Description
POST	/auth/register	Register a new user
POST	/auth/login	Login and receive JWT
Products
Method	Endpoint	Description
POST	/products	Create a product
GET	/products	Get all products
GET	/products/:id	Get product details
PATCH	/products/:id	Update a product
DELETE	/products/:id	Delete a product
Cart
Method	Endpoint	Description
POST	/cart	Add product to cart
GET	/cart	View cart
PATCH	/cart/:id	Update cart item
DELETE	/cart/:id	Remove item from cart
Orders
Method	Endpoint	Description
POST	/orders	Place an order
GET	/orders	Get user orders
GET	/orders/:id	Get order details
PATCH	/orders/:id/status	Update order status

SECURITY FEATURES:-----
JWT Authentication
Password Hashing with bcrypt
Protected Routes
Input Validation
Environment Variable Configuration
Centralized Error Handling


Author:
Shashank Awasthi:
Backend Developer | Node.js | Express.js | MongoDB