import User from "../models/User.js";
import jwt from "jsonwebtoken";

// ======================================
// Register User
// ======================================

export const registerUser = async (req, res) => {

    try {

        const {
            firstName,
            lastName,
            email,
            password,
            role,
            phone
        } = req.body;

        // ==========================
        // Required Fields
        // ==========================

        if (
            !firstName ||
            !lastName ||
            !email ||
            !password
        ) {

            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });

        }

        // ==========================
        // Check Existing User
        // ==========================

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {

            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });

        }

        // ==========================
        // Create User
        // ==========================

        const user = await User.create({

            firstName,
            lastName,
            email: email.toLowerCase(),
            password,
            role,
            phone

        });

        return res.status(201).json({

            success: true,
            message: "Registration Successful.",

            data: {

                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role

            }

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};

// ======================================
// Login User
// ======================================

export const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                success: false,
                message: "Email and Password are required."

            });

        }

        const user = await User.findOne({

            email: email.toLowerCase()

        });

        if (!user) {

            return res.status(401).json({

                success: false,
                message: "Invalid Email or Password."

            });

        }

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {

            return res.status(401).json({

                success: false,
                message: "Invalid Email or Password."

            });

        }

        // ==========================
        // Generate JWT Token
        // ==========================

        const token = jwt.sign(

            {

                id: user._id,
                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }

        );

        // ==========================
        // Cookie
        // ==========================

        res.cookie("token", token, {

            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000

        });

        // ==========================
        // Response
        // ==========================

        return res.status(200).json({

            success: true,

            message: "Login Successful.",

            token,

            user: {

                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role

            }

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};