import express from "express";

import {
    registerUser,
    loginUser
} from "../controllers/authController.js";

const router = express.Router();

// ======================================
// Register Route Information
// ======================================

router.get("/register", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Registration endpoint is active. Please use POST request to register a new user."

    });

});

// ======================================
// Register User
// ======================================

router.post("/register", registerUser);

// ======================================
// Login User
// ======================================

router.post("/login", loginUser);

export default router;