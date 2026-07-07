import express from "express";

import {

    createExam,

    getExams

} from "../controllers/examController.js";

import {

    protect,

    authorize

} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(

    "/",

    protect,

    authorize("admin"),

    createExam

);

router.get(

    "/",

    protect,

    authorize("admin"),

    getExams

);

export default router;