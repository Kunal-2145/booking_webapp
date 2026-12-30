import { Router } from "express";

import {
    createMovie,
    deleteMovie,
    getMovies,
    getMovie,
    updateMovie
} from "../controllers/movies.controller.js";

import { validate } from "../middlewares/movies.middleware.js";

import {
    createMovieSchema,
    updateMovieSchema
} from "../validators/movie.validator.js";

const router = Router();

router.post("/", validate(createMovieSchema), createMovie);

router.get("/", getMovies);

router.get("/:id", getMovie);

router.put("/:id", validate(updateMovieSchema), updateMovie);

router.patch("/:id", validate(updateMovieSchema), updateMovie);

router.delete("/:id", deleteMovie);

export default router;