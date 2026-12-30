import type { Request, Response } from "express";

import {
    createTheatreService,
    getTheatresService,
    getTheatreService,
    updateTheatreService,
    replaceTheatreService,
    deleteTheatreService
} from "../services/theatre.services.js";

import {
    successResponseBody,
    errorResponseBody
} from "../utils/responsebody.js";

// CREATE THEATRE
export const createTheatre = async (req: Request, res: Response) => {
    try {
        const theatre = await createTheatreService(req.body);

        return res.status(201).json({
            ...successResponseBody,
            message: "Theatre created successfully",
            data: theatre
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to create theatre",
            err: error
        });
    }
};

// GET ALL THEATRES
export const getTheatres = async (req: Request, res: Response) => {
    try {
        const theatres = await getTheatresService();

        return res.status(200).json({
            ...successResponseBody,
            message: "Theatres fetched successfully",
            data: theatres
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch theatres",
            err: error
        });
    }
};

// GET THEATRE BY ID
export const getTheatre = async (req: Request<{id:string}>, res: Response) => {
    try {
        const {id}=req.params
        const theatre = await getTheatreService(id);

        if (!theatre) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Theatre not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Theatre fetched successfully",
            data: theatre
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch theatre",
            err: error
        });
    }
};

// UPDATE THEATRE (PATCH)
export const updateTheatre = async (req: Request<{id:string}>, res: Response) => {
    try {
        const theatre = await updateTheatreService(req.params.id, req.body);

        if (!theatre) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Theatre not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Theatre updated successfully",
            data: theatre
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to update theatre",
            err: error
        });
    }
};

// REPLACE THEATRE (PUT)
export const replaceTheatre = async (req: Request<{id:string}>, res: Response) => {
    try {
        const theatre = await replaceTheatreService(req.params.id, req.body);

        if (!theatre) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Theatre not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Theatre replaced successfully",
            data: theatre
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to replace theatre",
            err: error
        });
    }
};

// DELETE THEATRE
export const deleteTheatre = async (req: Request<{id:string}>, res: Response) => {
    try {
        const theatre = await deleteTheatreService(req.params.id);

        if (!theatre) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Theatre not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Theatre deleted successfully",
            data: theatre
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to delete theatre",
            err: error
        });
    }
};