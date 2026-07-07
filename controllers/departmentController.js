import Department from "../models/Department.js";

// ======================================
// Create Department
// ======================================

export const createDepartment = async (req, res) => {

    try {

        const department = await Department.create(req.body);

        return res.status(201).json({

            success: true,

            message: "Department created successfully.",

            data: department

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ======================================
// Get All Departments
// ======================================

export const getDepartments = async (req, res) => {

    try {

        const departments = await Department.find()
            .populate("hod", "firstName lastName email")
            .sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,

            count: departments.length,

            data: departments

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};