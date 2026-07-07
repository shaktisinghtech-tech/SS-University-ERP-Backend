import express from "express";

import {
    createCourse,
    getCourses
} from "../controllers/courseController.js";

import {
    protect,
    authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorize("admin"),
    createCourse
);

router.get(
    "/",
    protect,
    authorize("admin"),
    getCourses
);

export default router;