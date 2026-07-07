import Exam from "../models/Exam.js";

import asyncHandler from "../utils/asyncHandler.js";

import ApiResponse from "../utils/ApiResponse.js";

// ======================================
// Create Exam
// ======================================

export const createExam = asyncHandler(async (req, res) => {

    const exam = await Exam.create(req.body);

    res.status(201).json(

        new ApiResponse(

            201,

            "Exam created successfully.",

            exam

        )

    );

});

// ======================================
// Get All Exams
// ======================================

export const getExams = asyncHandler(async (req, res) => {

    const exams = await Exam.find()

        .populate("department", "name code")

        .populate("course", "name code")

        .populate("subject", "name code")

        .sort({ examDate: 1 });

    res.status(200).json(

        new ApiResponse(

            200,

            "Exam list fetched successfully.",

            exams

        )

    );

});