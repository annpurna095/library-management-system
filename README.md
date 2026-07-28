# 📚 Library Management System

A RESTful Library Management System Backend developed using **Node.js**, **Express.js**, and **MongoDB**. This project provides APIs to manage books, users, subscriptions, and book issuance while following the **MVC (Model-View-Controller)** architecture.

## 🚀 Features

- User Registration and Management
- Book Management (Create, Read, Update, Delete)
- Book Issue Management
- Subscription Management
- Fine Calculation for overdue subscriptions and issued books
- RESTful API Design
- MongoDB Database Integration
- Modular MVC Architecture
- Environment Variable Configuration using dotenv

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon

---

## 📁 Project Structure

```
library-management-system/
│
├── controllers/
├── models/
├── routes/
├── config/
├── utils/
├── .env
├── app.js
├── package.json
└── README.md
```

---

## 📌 API Endpoints

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Get all users |
| POST | `/users` | Register a new user |
| GET | `/users/:id` | Get user by ID |
| PUT | `/users/:id` | Update user details |
| DELETE | `/users/:id` | Delete a user (only if no issued books or pending fine) |

---

### Subscription

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users/subscription-details/:id` | Get subscription details including validity and fine |

---

### Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | Get all books |
| POST | `/books` | Add a new book |
| GET | `/books/:id` | Get book by ID |
| PUT | `/books/:id` | Update book details |
| DELETE | `/books/:id` | Delete a book |

---

### Issued Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books/issued` | Get all issued books |
| GET | `/books/issued/withFine` | Get issued books with calculated fine |

---

## 📖 Subscription Plans

| Plan | Duration |
|------|----------|
| Basic | 3 Months |
| Standard | 6 Months |
| Premium | 12 Months |

---

## 💰 Fine Policy

- Missed Subscription Renewal: **$100**
- Missed Book Return Deadline: **$100**
- Missed Both Subscription Renewal and Book Return: **$200**

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/library-management-system.git
```

### Navigate to the Project Folder

```bash
cd library-management-system
```

### Install Dependencies

```bash
npm install
```

### Create a `.env` File

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### Start the Development Server

```bash
npm run dev
```

The server will start on:

```
http://localhost:3000
```

---

## 🏗️ Architecture

This project follows the **MVC (Model-View-Controller)** architecture.

- **Models** – Define MongoDB schemas and data structure.
- **Controllers** – Handle business logic.
- **Routes** – Define API endpoints.
- **Configuration** – Database and environment setup.

---

## 🧪 API Testing

The APIs can be tested using:

- Postman
- Thunder Client (VS Code)

---

## 📚 Concepts Used

- REST APIs
- CRUD Operations
- Express Routing
- MongoDB & Mongoose
- MVC Architecture
- Environment Variables
- HTTP Methods
- JSON Data Handling
- Error Handling

---

## 🔮 Future Improvements

- JWT Authentication
- Role-Based Authorization
- Book Search & Filtering
-
---

## 👨‍💻 Author

**Annpurna**

