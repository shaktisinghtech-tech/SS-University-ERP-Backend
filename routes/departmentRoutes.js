import express from "express";

import {
    createDepartment,
    getDepartments
} from "../controllers/departmentController.js";

import {
    protect,
    authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorize("admin"),
    createDepartment
);

router.get(
    "/",
    protect,
    authorize("admin"),
    getDepartments
);

export default router;