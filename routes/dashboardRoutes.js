import express from "express";

import { getAdminDashboard } from "../controllers/dashboardController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(

    "/admin",

    protect,

    authorize("admin"),

    getAdminDashboard

);

export default router;