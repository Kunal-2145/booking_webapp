
import { Router } from "express";

import {
    createScreen,
    getAllScreens,
    getScreenById,
    updateScreen,
    replaceScreen,
    deleteScreen
} from "../controllers/screen.controller.js";

import {
    validateCreateScreen,
    validateUpdateScreen,
    validateReplaceScreen
} from "../middlewares/screen.middleware.js";

const router = Router();

router.post("/", validateCreateScreen, createScreen);

router.get("/", getAllScreens);

router.get("/:id", getScreenById);

router.patch("/:id", validateUpdateScreen, updateScreen);

router.put("/:id", validateReplaceScreen, replaceScreen);

router.delete("/:id", deleteScreen);

export default router;
