# 🎓 S.S University ERP Backend

A complete REST API backend for the S.S University ERP System built using Node.js, Express.js, MongoDB, and JWT Authentication.

---

# 🚀 Features

- User Authentication (JWT)
- Admin Dashboard
- Student Management
- Teacher Management
- Department Management
- Course Management
- Subject Management
- Attendance Management
- Timetable Management
- Examination Management
- Result Management
- Dashboard Statistics
- Swagger API Documentation
- File Upload (Student Profile Image)
- Validation
- Global Error Handling
- Role Based Authentication

---

# 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- Swagger
- Helmet
- Morgan
- CORS

---

# 📁 Project Structure

```
backend
│
├── config
├── controllers
├── middleware
├── models
├── routes
├── uploads
├── validations
├── utils
├── server.js
├── package.json
└── README.md
```

---

# ⚙ Installation

Clone Repository

```bash
git clone <repository-url>
```

Go to backend

```bash
cd backend
```

Install packages

```bash
npm install
```

Create .env

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Start Server

```bash
npm run dev
```

---

# 📌 API Documentation

Swagger Documentation

```
http://localhost:5000/api/docs
```

---

# 🔐 Authentication

Uses JWT Authentication.

Protected Routes require

```
Authorization: Bearer YOUR_TOKEN
```

---

# 📦 Main APIs

## Authentication

- Login
- Register
- Profile

## Students

- Create Student
- Get Students
- Get Student By ID
- Update Student
- Delete Student

## Teachers

- CRUD Operations

## Departments

- CRUD Operations

## Courses

- CRUD Operations

## Subjects

- CRUD Operations

## Attendance

- CRUD Operations

## Timetable

- CRUD Operations

## Exams

- CRUD Operations

## Results

- CRUD Operations

## Dashboard

- Statistics
- Admin Dashboard

---

# 👨‍💻 Developed By

Shakti Rajput

S.S University ERP Backend Project

2026