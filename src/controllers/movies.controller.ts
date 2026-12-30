
import type { Request, Response } from "express";

import {
    createMovieService,
    deleteMovieService,
    getMoviesService,
    getMovieService,
    updateMovieService
} from "../services/movies.services.js";

import {
    successResponseBody,
    errorResponseBody
} from "../utils/responsebody.js";

// CREATE MOVIE
export const createMovie = async (req: Request, res: Response) => {
    try {
        const movie = await createMovieService(req.body);

        return res.status(201).json({
            ...successResponseBody,
            message: "Movie created successfully",
            data: movie
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to create movie"
        });
    }
};

// DELETE MOVIE
export const deleteMovie = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const { id } = req.params;
        const deletedMovie = await deleteMovieService(id);

        if (!deletedMovie) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Movie not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Movie deleted successfully",
            data: deletedMovie
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to delete movie"
        });
    }
};

// GET ALL MOVIES
export const getMovies = async (req: Request, res: Response) => {
    try {
        const movies = await getMoviesService();

        return res.status(200).json({
            ...successResponseBody,
            message: "Movies fetched successfully",
            count: movies.length,
            data: movies
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch movies"
        });
    }
};

// GET SINGLE MOVIE
export const getMovie = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const { id } = req.params;
        const movie = await getMovieService(id);

        if (!movie) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Movie not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Movie fetched successfully",
            data: movie
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch movie"
        });
    }
};

// UPDATE MOVIE
export const updateMovie = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const { id } = req.params;
        const movieData = req.body;

        const updatedMovie = await updateMovieService(id, movieData);

        if (!updatedMovie) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Movie not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Movie updated successfully",
            data: updatedMovie
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to update movie"
        });
    }
};
