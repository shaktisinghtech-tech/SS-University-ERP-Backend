import express from "express";


import {
    validateStudent,
    validate
} from "../validations/studentValidation.js";

import upload from "../middleware/uploadMiddleware.js";

import {

    createStudent,

    getStudents,

    getStudentById,

    updateStudent,

    deleteStudent

} from "../controllers/studentController.js";

import {

    protect,

    authorize

} from "../middleware/authMiddleware.js";

const router = express.Router();

// ======================================
// Create Student
// ======================================

router.post(

    "/",

    protect,

    authorize("admin"),

    upload.single("profileImage"),

    validateStudent,

    validate,
    
    createStudent
);

// ======================================
// Get All Students
// ======================================

router.get(

    "/",

    protect,

    authorize("admin"),

    getStudents

);

// ======================================
// Get Student By ID
// ======================================

router.get(

    "/:id",

    protect,

    authorize("admin"),

    getStudentById

);

// ======================================
// Update Student
// ======================================

router.put(

    "/:id",

    protect,

    authorize("admin"),

    updateStudent

);

// ======================================
// Delete Student
// ======================================

router.delete(

    "/:id",

    protect,

    authorize("admin"),

    deleteStudent

);

export default router;