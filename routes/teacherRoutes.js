import express from "express";

import {

    createTeacher,

    getTeachers

} from "../controllers/teacherController.js";

import {

    protect,

    authorize

} from "../middleware/authMiddleware.js";

const router = express.Router();

// Create Teacher

router.post(

    "/",

    protect,

    authorize("admin"),

    createTeacher

);

// Get Teachers

router.get(

    "/",

    protect,

    authorize("admin"),

    getTeachers

);

export default router;