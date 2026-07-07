import express from "express";

import {

    createTimetable,

    getTimetable

} from "../controllers/timetableController.js";

import {

    protect,

    authorize

} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorize("admin"),
    createTimetable
);

router.get(
    "/",
    protect,
    authorize("admin"),
    getTimetable
);

export default router;