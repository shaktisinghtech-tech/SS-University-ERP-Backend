import { body, validationResult } from "express-validator";

// ======================================
// Student Validation Rules
// ======================================

export const validateStudent = [

    body("enrollmentNo")
        .notEmpty()
        .withMessage("Enrollment Number is required."),

    body("firstName")
        .notEmpty()
        .withMessage("First Name is required."),

    body("lastName")
        .notEmpty()
        .withMessage("Last Name is required."),

    body("email")
        .isEmail()
        .withMessage("Please enter a valid email."),

    body("phone")
        .isLength({ min: 10, max: 10 })
        .withMessage("Phone number must be 10 digits."),

    body("semester")
        .isInt({ min: 1, max: 8 })
        .withMessage("Semester must be between 1 and 8.")

];

// ======================================
// Validation Middleware
// ======================================

export const validate = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,

            errors: errors.array()

        });

    }

    next();

};