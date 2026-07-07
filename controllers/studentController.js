import Student from "../models/Student.js";
import asyncHandler from "../utils/asyncHandler.js";

// ======================================
// Add Student
// ======================================

export const createStudent = asyncHandler(async (req, res) => {

    if (req.file) {

    req.body.profileImage = req.file.filename;

}

const student = await Student.create(req.body);

    return res.status(201).json({

        success: true,

        message: "Student added successfully.",

        data: student

    });

});

// ======================================
// Get All Students
// Search + Pagination + Sorting
// ======================================

export const getStudents = asyncHandler(async (req, res) => {

    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const search = req.query.search || "";

    const sort = req.query.sort || "createdAt";

    const query = {

        $or: [

            {
                firstName: {
                    $regex: search,
                    $options: "i"
                }
            },

            {
                lastName: {
                    $regex: search,
                    $options: "i"
                }
            },

            {
                enrollmentNo: {
                    $regex: search,
                    $options: "i"
                }
            }

        ]

    };

    const students = await Student.find(query)
        .sort({ [sort]: 1 })
        .skip(skip)
        .limit(limit);

    const totalStudents = await Student.countDocuments(query);

    res.status(200).json({

        success: true,

        page,

        limit,

        totalStudents,

        totalPages: Math.ceil(totalStudents / limit),

        count: students.length,

        data: students

    });

});

// ======================================
// Get Student By ID
// ======================================

export const getStudentById = asyncHandler(async (req, res) => {

    const student = await Student.findById(req.params.id);

    if (!student) {

        return res.status(404).json({

            success: false,

            message: "Student Not Found."

        });

    }

    return res.status(200).json({

        success: true,

        data: student

    });

});

// ======================================
// Update Student
// ======================================

export const updateStudent = asyncHandler(async (req, res) => {

    const student = await Student.findByIdAndUpdate(

        req.params.id,

        req.body,

        {

            new: true,

            runValidators: true

        }

    );

    if (!student) {

        return res.status(404).json({

            success: false,

            message: "Student Not Found."

        });

    }

    return res.status(200).json({

        success: true,

        message: "Student Updated Successfully.",

        data: student

    });

});

// ======================================
// Delete Student
// ======================================

export const deleteStudent = asyncHandler(async (req, res) => {

    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {

        return res.status(404).json({

            success: false,

            message: "Student Not Found."

        });

    }

    return res.status(200).json({

        success: true,

        message: "Student Deleted Successfully."

    });

});