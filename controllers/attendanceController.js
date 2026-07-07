import Attendance from "../models/Attendance.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

// ======================================
// Mark Attendance
// ======================================

export const markAttendance = asyncHandler(async (req, res) => {

    const attendance = await Attendance.create(req.body);

    res.status(201).json(

        new ApiResponse(

            201,

            "Attendance marked successfully.",

            attendance

        )

    );

});

// ======================================
// Get All Attendance
// ======================================

export const getAttendance = asyncHandler(async (req, res) => {

    const attendance = await Attendance.find()

        .populate("student", "firstName lastName enrollmentNo")

        .populate("teacher", "firstName lastName")

        .populate("subject", "name code")

        .sort({ date: -1 });

    res.status(200).json(

        new ApiResponse(

            200,

            "Attendance fetched successfully.",

            attendance

        )

    );

});