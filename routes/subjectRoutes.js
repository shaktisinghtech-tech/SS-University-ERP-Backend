import express from "express";

import {
    createSubject,
    getSubjects
} from "../controllers/subjectController.js";

import {
    protect,
    authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorize("admin"),
    createSubject
);

router.get(
    "/",
    protect,
    authorize("admin"),
    getSubjects
);

export default router;