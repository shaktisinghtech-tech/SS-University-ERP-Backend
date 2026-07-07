import Timetable from "../models/Timetable.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

// ======================================
// Create Timetable
// ======================================

export const createTimetable = asyncHandler(async (req, res) => {

    const timetable = await Timetable.create(req.body);

    res.status(201).json(

        new ApiResponse(

            201,

            "Timetable created successfully.",

            timetable

        )

    );

});

// ======================================
// Get Timetable
// ======================================

export const getTimetable = asyncHandler(async (req, res) => {

    const timetable = await Timetable.find()

        .populate("department", "name")

        .populate("course", "name")

        .populate("subject", "name")

        .populate("teacher", "firstName lastName")

        .sort({ day: 1 });

    res.status(200).json(

        new ApiResponse(

            200,

            "Timetable fetched successfully.",

            timetable

        )

    );

});