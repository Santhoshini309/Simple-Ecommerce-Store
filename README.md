
# 🛒 Simple E-Commerce Store

### A Full-Stack Web Application Built Using HTML, CSS, JavaScript, Node.js and Express.js

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
</p>

---

## 📌 Project Overview

The **Simple E-Commerce Store** is a full-stack web application designed to provide a simple and user-friendly online shopping experience.

The application allows users to browse products, view product details and prices, add products to a shopping cart, manage quantities, calculate the total amount, and place orders through a checkout process.

The frontend is developed using HTML, CSS, and JavaScript, while the backend is powered by Node.js and Express.js. REST API endpoints enable communication between the frontend and backend for retrieving products and processing orders.

This project demonstrates fundamental full-stack web development concepts, including frontend development, backend integration, API handling, cart management, and order processing.

## ✨ Key Features

### 🛍️ Product Management
- Display available products with product images.
- Show product names and prices.
- Dynamic product rendering using JavaScript.
- Retrieve product information from the backend API.

### 🛒 Shopping Cart
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Automatically update quantities for existing products.
- Remove products from the cart.
- Display selected products and their quantities.

### 💰 Price Calculation
- Automatically calculate product subtotals.
- Dynamically update the total shopping cart amount.
- Calculate the order total based on product quantities.

### 📦 Checkout and Order Processing
- Validate the shopping cart before checkout.
- Submit order details to the backend.
- Validate product IDs and quantities.
- Generate a unique order ID.
- Display order confirmation and total amount.

### 🎨 User Interface
- Modern and clean shopping interface.
- Responsive product card layout.
- Attractive navigation and hero section.
- Product image presentation.
- Interactive buttons and hover effects.
- Responsive layout for different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the web application |
| CSS3 | Styling and responsive user interface |
| JavaScript | Frontend logic and cart functionality |
| Node.js | Backend runtime environment |
| Express.js | Server development and API handling |
| Fetch API | Communication between frontend and backend |
| REST API | Product retrieval and order processing |

## 📂 Project Structure

```text
Simple-Ecommerce-Store/
│
├── backend/
│   ├── app.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── images/
│   │   ├── product1.jpg
│   │   └── product2.jpg
│   │
│   ├── index.html
│   ├── product.css
│   └── app.js
│
├── screenshots/
│   ├── 01-homepage.png
│   ├── 02-product-listing.png
│   ├── 03-shopping-cart.png
│   ├── 04-quantity-management.png
│   └── 05-order-confirmation.png
│
└── README.md
```

## 📸 Application Screenshots

### 1. Homepage

<!-- Add homepage screenshot here -->
![Homepage](screenshots/01-homepage.png)

### 2. Product Listing

<!-- Add product listing screenshot here -->
![Product Listing](screenshots/02-product-listing.png)

### 3. Shopping Cart

<!-- Add shopping cart screenshot here -->
![Shopping Cart](screenshots/03-shopping-cart.png)

### 4. Quantity Management

<!-- Add quantity management screenshot here -->
![Quantity Management](screenshots/04-quantity-management.png)

### 5. Order Confirmation

<!-- Add order confirmation screenshot here -->
![Order Confirmation](screenshots/05-order-confirmation.png)

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm (Node Package Manager)
- Visual Studio Code or any code editor
- Google Chrome or another modern web browser

### Step 1: Clone the Repository

```bash
git clone https://github.com/Santhoshini309/Simple-Ecommerce-Store.git
```

### Step 2: Navigate to the Project Folder

```bash
cd Simple-Ecommerce-Store
```

### Step 3: Navigate to the Backend Folder

```bash
cd backend
```

### Step 4: Install Dependencies

```bash
npm install
```

### Step 5: Start the Backend Server

```bash
node app.js
```

The server will start at:

```text
http://localhost:3000
```

### Step 6: Open the Application

Open Google Chrome and navigate to:

```text
http://localhost:3000
```

The application will load the frontend served by the Express.js backend.

## 🔗 API Documentation

The application uses REST API endpoints to retrieve products and process customer orders.

| HTTP Method | API Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieves all available products |
| POST | `/api/orders` | Validates and places a customer order |
| GET | `/api/orders` | Retrieves all placed orders |

### 1. Get Products

**Endpoint:**
```http
GET /api/products
```

Retrieves the list of available products from the backend.

### 2. Place an Order

**Endpoint:**
```http
POST /api/orders
```

**Sample Request Body:**

```json
{
  "items": [
    {
      "id": "1",
      "quantity": 2
    },
    {
      "id": "2",
      "quantity": 1
    }
  ]
}
```

The backend validates the submitted products and quantities, calculates the total amount, and creates an order.

### 3. Get All Orders

**Endpoint:**
```http
GET /api/orders
```

Retrieves the orders stored in the backend's in-memory order collection.

## 🔄 Application Workflow

1. The user opens the E-Commerce Store.
2. The frontend sends a request to the backend to retrieve available products.
3. The backend responds with product information.
4. Products are dynamically displayed with images, names, and prices.
5. The user adds products to the shopping cart.
6. The user can increase, decrease, or remove products.
7. The application calculates and displays the total amount.
8. The user proceeds to checkout.
9. The frontend sends the selected product IDs and quantities to the backend.
10. The backend validates the order and calculates the final amount.
11. An order ID is generated and an order confirmation is returned to the frontend.
12. The shopping cart is cleared after successful checkout.

## 🧠 Concepts Implemented

- DOM Manipulation
- JavaScript Event Handling
- JavaScript Array Methods
- Fetch API
- Asynchronous JavaScript and Promises
- RESTful API Development
- Express.js Routing
- Middleware Integration
- Request and Response Handling
- Backend Validation
- Dynamic Price Calculation
- Full-Stack Frontend and Backend Integration

## ⚠️ Current Limitations

- Product and order data are stored in memory.
- Order information is not permanently stored in a database.
- User authentication is not implemented.
- Online payment integration is not available.
- The application currently contains sample product data.

**Note:** Orders are lost when the backend server restarts because persistent database storage has not yet been implemented.

## 🚀 Future Enhancements

- Integrate MySQL or MongoDB for persistent data storage.
- Implement user registration and login functionality.
- Add product search and filtering.
- Introduce product categories.
- Implement an admin dashboard.
- Add order history and order tracking.
- Integrate a secure payment gateway.
- Add product reviews and ratings.
- Improve product management functionality.

## 🎯 Learning Outcomes

Through this project, I gained practical exposure to:

- Developing responsive user interfaces using HTML and CSS.
- Implementing interactive functionality using JavaScript.
- Building backend applications using Node.js and Express.js.
- Creating and integrating REST API endpoints.
- Connecting frontend applications with backend services.
- Managing shopping cart operations and checkout workflows.
- Handling and validating HTTP requests.
- Understanding the fundamentals of full-stack web development.

## 👩‍💻 Developer

**Santhoshini Poladi**

Aspiring Java Full Stack Developer | CSE (Data Science)

📍 Hyderabad, Telangana, India

- **GitHub:** [Santhoshini309](https://github.com/Santhoshini309)
- **LinkedIn:** [Santhoshini Poladi](https://www.linkedin.com/in/santhoshini-poladi/)

---

## 📄 Project Information

**Project Name:** Simple E-Commerce Store

**Project Type:** Full-Stack Web Development

**Development:** CodeAlpha Internship Project

**Technologies:** HTML, CSS, JavaScript, Node.js and Express.js

---

<p align="center">
  <b>Developed by Santhoshini Poladi</b>
</p>

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>
