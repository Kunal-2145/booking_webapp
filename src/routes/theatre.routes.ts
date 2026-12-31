
import { Router } from "express";

import {
    createTheatre,
    getTheatres,
    getTheatre,
    updateTheatre,
    replaceTheatre,
    deleteTheatre
} from "../controllers/theatre.controller.js";

import { validate } from "../middlewares/theatre.middleware.js";

import {
    createTheatreSchema,
    updateTheatreSchema,
    replaceTheatreSchema
} from "../validators/theatre.validator.js";

const router = Router();


router.post(
    "/",
    validate(createTheatreSchema),
    createTheatre
);


router.get("/", getTheatres);


router.get("/:id", getTheatre);


router.patch(
    "/:id",
    validate(updateTheatreSchema),
    updateTheatre
);


router.put(
    "/:id",
    validate(replaceTheatreSchema),
    replaceTheatre
);


router.delete("/:id", deleteTheatre);

export default router;
