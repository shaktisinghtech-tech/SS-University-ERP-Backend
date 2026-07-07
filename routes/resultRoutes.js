import express from "express";

import {

    createResult,

    getResults

} from "../controllers/resultController.js";

import {

    protect,

    authorize

} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(

    "/",

    protect,

    authorize("admin"),

    createResult

);

router.get(

    "/",

    protect,

    authorize("admin"),

    getResults

);

export default router;