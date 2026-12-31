
import type{ Request, Response } from "express";

import {
    createScreenService,
    getAllScreensService,
    getScreenByIdService,
    updateScreenService,
    replaceScreenService,
    deleteScreenService
} from "../services/screen.services.js";

import {
    successResponseBody,
    errorResponseBody
} from "../utils/responsebody.js";

export const createScreen = async (req: Request, res: Response) => {
    try {
        const screen = await createScreenService(req.body);

        return res.status(201).json({
            ...successResponseBody,
            message: "Screen created successfully",
            data: screen
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to create screen",
            err: error
        });
    }
};

export const getAllScreens = async (_req: Request, res: Response) => {
    try {
        const screens = await getAllScreensService();

        return res.status(200).json({
            ...successResponseBody,
            message: "Screens fetched successfully",
            data: screens
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch screens",
            err: error
        });
    }
};

export const getScreenById = async (req: Request, res: Response) => {
    try {
        const screen = await getScreenByIdService(req.params.id as string);

        if (!screen) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Screen not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Screen fetched successfully",
            data: screen
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch screen",
            err: error
        });
    }
};

export const updateScreen = async (req: Request, res: Response) => {
    try {
        const screen = await updateScreenService(
            req.params.id as string,
            req.body
        );

        if (!screen) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Screen not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Screen updated successfully",
            data: screen
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to update screen",
            err: error
        });
    }
};

export const replaceScreen = async (req: Request, res: Response) => {
    try {
        const screen = await replaceScreenService(
            req.params.id as string,
            req.body
        );

        if (!screen) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Screen not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Screen replaced successfully",
            data: screen
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to replace screen",
            err: error
        });
    }
};

export const deleteScreen = async (req: Request, res: Response) => {
    try {
        const screen = await deleteScreenService(req.params.id as string);

        if (!screen) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Screen not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Screen deleted successfully",
            data: screen
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to delete screen",
            err: error
        });
    }
};
