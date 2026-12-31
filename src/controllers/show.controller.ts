
import type{ Request, Response } from "express";

import {
    createShowService,
    getAllShowsService,
    getShowByIdService,
    updateShowService,
    replaceShowService,
    deleteShowService
} from "../services/show.services.js";

import {
    successResponseBody,
    errorResponseBody
} from "../utils/responsebody.js";

export const createShow = async (req: Request, res: Response) => {
    try {
        const show = await createShowService(req.body);

        return res.status(201).json({
            ...successResponseBody,
            message: "Show created successfully",
            data: show
        });
    } catch (error) {
        return res.status(400).json({
            ...errorResponseBody,
            message: error instanceof Error
                ? error.message
                : "Failed to create show",
            err: error
        });
    }
};

export const getAllShows = async (_req: Request, res: Response) => {
    try {
        const shows = await getAllShowsService();

        return res.status(200).json({
            ...successResponseBody,
            message: "Shows fetched successfully",
            data: shows
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch shows",
            err: error
        });
    }
};

export const getShowById = async (req: Request, res: Response) => {
    try {
        const show = await getShowByIdService(req.params.id as string);

        if (!show) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Show not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Show fetched successfully",
            data: show
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch show",
            err: error
        });
    }
};

export const updateShow = async (req: Request, res: Response) => {
    try {
        const show = await updateShowService(
            req.params.id as string,
            req.body
        );

        if (!show) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Show not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Show updated successfully",
            data: show
        });
    } catch (error) {
        return res.status(400).json({
            ...errorResponseBody,
            message: error instanceof Error
                ? error.message
                : "Failed to update show",
            err: error
        });
    }
};

export const replaceShow = async (req: Request, res: Response) => {
    try {
        const show = await replaceShowService(
            req.params.id as string,
            req.body
        );

        if (!show) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Show not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Show replaced successfully",
            data: show
        });
    } catch (error) {
        return res.status(400).json({
            ...errorResponseBody,
            message: error instanceof Error
                ? error.message
                : "Failed to replace show",
            err: error
        });
    }
};

export const deleteShow = async (req: Request, res: Response) => {
    try {
        const show = await deleteShowService(req.params.id as string);

        if (!show) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Show not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Show deleted successfully",
            data: show
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to delete show",
            err: error
        });
    }
};
