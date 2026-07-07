import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import subjectRoutes from "./routes/subjectRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import timetableRoutes from "./routes/timetableRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import resultRoutes from "./routes/resultRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import { swaggerUi, specs } from "./config/swagger.js";
import path from "path";

import errorHandler from "./middleware/errorMiddleware.js";


// ======================================
// Load Environment Variables
// ======================================

dotenv.config();

// ======================================
// Create Express App
// ======================================

const app = express();

// ======================================
// Connect MongoDB
// ======================================

connectDB();

// ======================================
// Global Middleware
// ======================================

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(cookieParser());

// ======================================
// Home Route
// ======================================

app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Welcome to S.S University ERP Backend API",

        version: "1.0.0"

    });

});

// ======================================
// API Routes
// ======================================

app.use("/api/auth", authRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/teachers", teacherRoutes);

app.use("/api/departments", departmentRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/subjects", subjectRoutes);

app.use("/api/attendance", attendanceRoutes);

app.use("/api/timetable", timetableRoutes);

app.use("/api/results", resultRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/exams", examRoutes);

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(specs));

app.use("/uploads", express.static("uploads"));

// Global Error Handler

app.use(errorHandler);

// ======================================
// 404 Handler
// ======================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "API Route Not Found"

    });

});

// ======================================
// Start Server
// ======================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.clear();

    console.log("");

    console.log("========================================");
    console.log("     S.S UNIVERSITY ERP BACKEND");
    console.log("========================================");
    console.log(` Server      : http://localhost:${PORT}`);
    console.log(` Environment : ${process.env.NODE_ENV}`);
    console.log(" Database    : MongoDB");
    console.log(" Status      : Running");
    console.log("========================================");

});