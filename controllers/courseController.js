import Course from "../models/Course.js";

// ======================================
// Create Course
// ======================================

export const createCourse = async (req, res) => {

    try {

        console.log("Request Body:", req.body);

        const course = await Course.create(req.body);

        return res.status(201).json({

            success: true,

            message: "Course created successfully.",

            data: course

        });

    } catch (error) {

        console.error("Create Course Error:", error);

        return res.status(500).json({

            success: false,

            message: error.message,

            error

        });

    }

};

// ======================================
// Get All Courses
// ======================================

export const getCourses = async (req, res) => {

    try {

        const courses = await Course.find()
            .populate("department", "name code")
            .sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,

            count: courses.length,

            data: courses

        });

    } catch (error) {

        console.error("Get Courses Error:", error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};