
import { Router } from "express";

import {
    createShow,
    getAllShows,
    getShowById,
    updateShow,
    replaceShow,
    deleteShow
} from "../controllers/show.controller.js";

import {
    validateCreateShow,
    validateUpdateShow,
    validateReplaceShow
} from "../middlewares/show.middleware.js";

const router = Router();

router.post("/", validateCreateShow, createShow);

router.get("/", getAllShows);

router.get("/:id", getShowById);

router.patch("/:id", validateUpdateShow, updateShow);

router.put("/:id", validateReplaceShow, replaceShow);

router.delete("/:id", deleteShow);

export default router;
