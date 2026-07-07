import express from "express";

import { getDashboard } from "../controllers/adminController.js";
import { getAdminDashboard } from "../controllers/dashboardController.js";

import {
    protect,
    authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// ======================================
// Admin Dashboard
// ======================================

router.get(
    "/dashboard",
    protect,
    authorize("admin"),
    getDashboard
);

// ======================================
// Dashboard Statistics
// ======================================

router.get(
    "/statistics",
    protect,
    authorize("admin"),
    getAdminDashboard
);

export default router;