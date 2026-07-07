import express from "express";

import {

    markAttendance,

    getAttendance

} from "../controllers/attendanceController.js";

import {

    protect,

    authorize

} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(

    "/",

    protect,

    authorize("admin"),

    markAttendance

);

router.get(

    "/",

    protect,

    authorize("admin"),

    getAttendance

);

export default router;