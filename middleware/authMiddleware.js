import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ======================================
// Verify JWT Token
// ======================================

export const protect = async (req, res, next) => {

    try {

        let token = null;

        // ==============================
        // Get Token From Cookie
        // ==============================

        if (req.cookies.token) {

            token = req.cookies.token;

        }

        // ==============================
        // Get Token From Header
        // ==============================

        if (

            !token &&

            req.headers.authorization &&

            req.headers.authorization.startsWith("Bearer ")

        ) {

            token = req.headers.authorization.split(" ")[1];

        }

        if (!token) {

            return res.status(401).json({

                success: false,

                message: "Access Denied. Please Login."

            });

        }

        const decoded = jwt.verify(

            token,

            process.env.JWT_SECRET

        );

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "User Not Found."

            });

        }

        req.user = user;

        next();

    }

    catch (error) {

        return res.status(401).json({

            success: false,

            message: "Invalid Token."

        });

    }

};
// ======================================
// Role Authorization
// ======================================

export const authorize = (...roles) => {

    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {

            return res.status(403).json({

                success: false,

                message: "Access Forbidden."

            });

        }

        next();

    };

};