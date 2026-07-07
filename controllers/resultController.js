import Result from "../models/Result.js";
import Exam from "../models/Exam.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

// ======================================
// Create Result
// ======================================

export const createResult = asyncHandler(async (req, res) => {

    const {

        student,
        exam,
        obtainedMarks

    } = req.body;

    const examData = await Exam.findById(exam);

    if (!examData) {

        return res.status(404).json({

            success: false,

            message: "Exam not found."

        });

    }

    const percentage =

        (obtainedMarks / examData.totalMarks) * 100;

    let grade = "F";

    let resultStatus = "Fail";

    if (percentage >= 90) {

        grade = "A+";
        resultStatus = "Pass";

    }

    else if (percentage >= 80) {

        grade = "A";
        resultStatus = "Pass";

    }

    else if (percentage >= 70) {

        grade = "B";
        resultStatus = "Pass";

    }

    else if (percentage >= 60) {

        grade = "C";
        resultStatus = "Pass";

    }

    else if (percentage >= 40) {

        grade = "D";
        resultStatus = "Pass";

    }

    const result = await Result.create({

        student,

        exam,

        obtainedMarks,

        totalMarks: examData.totalMarks,

        percentage,

        grade,

        resultStatus

    });

    res.status(201).json(

        new ApiResponse(

            201,

            "Result created successfully.",

            result

        )

    );

});

// ======================================
// Get Results
// ======================================

export const getResults = asyncHandler(async (req, res) => {

    const results = await Result.find()

        .populate(

            "student",

            "firstName lastName enrollmentNo"

        )

        .populate(

            "exam",

            "title examType"

        );

    res.status(200).json(

        new ApiResponse(

            200,

            "Results fetched successfully.",

            results

        )

    );

});