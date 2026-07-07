import Subject from "../models/Subject.js";

// ======================================
// Create Subject
// ======================================

export const createSubject = async (req, res) => {

    try {

        const subject = await Subject.create(req.body);

        return res.status(201).json({

            success: true,

            message: "Subject created successfully.",

            data: subject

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
// Get All Subjects
// ======================================

export const getSubjects = async (req, res) => {

    try {

        const subjects = await Subject.find()

            .populate("department", "name code")

            .populate("course", "name code")

            .populate("teacher", "firstName lastName")

            .sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,

            count: subjects.length,

            data: subjects

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};