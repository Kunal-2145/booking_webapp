
import type{ Request, Response } from "express";

import {
    createSeatService,
    bulkCreateSeatsService,
    getAllSeatsService,
    getSeatByIdService,
    updateSeatService,
    replaceSeatService,
    deleteSeatService
} from "../services/seat.services.js";

import {
    successResponseBody,
    errorResponseBody
} from "../utils/responsebody.js";

export const createSeat = async (req: Request, res: Response) => {
    try {
        const seat = await createSeatService(req.body);

        return res.status(201).json({
            ...successResponseBody,
            message: "Seat created successfully",
            data: seat
        });
    } catch (error) {
        return res.status(400).json({
            ...errorResponseBody,
            message: error instanceof Error
                ? error.message
                : "Failed to create seat",
            err: error
        });
    }
};

export const bulkCreateSeats = async (
    req: Request,
    res: Response
) => {
    try {
        const seats = await bulkCreateSeatsService(req.body);

        return res.status(201).json({
            ...successResponseBody,
            message: "Seats created successfully",
            data: seats
        });
    } catch (error) {
        return res.status(400).json({
            ...errorResponseBody,
            message: error instanceof Error
                ? error.message
                : "Failed to create seats",
            err: error
        });
    }
};

export const getAllSeats = async (
    _req: Request,
    res: Response
) => {
    try {
        const seats = await getAllSeatsService();

        return res.status(200).json({
            ...successResponseBody,
            message: "Seats fetched successfully",
            data: seats
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch seats",
            err: error
        });
    }
};

export const getSeatById = async (
    req: Request,
    res: Response
) => {
    try {
        const seat = await getSeatByIdService(req.params.id as string);

        if (!seat) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Seat not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Seat fetched successfully",
            data: seat
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to fetch seat",
            err: error
        });
    }
};

export const updateSeat = async (
    req: Request,
    res: Response
) => {
    try {
        const seat = await updateSeatService(
            req.params.id as string,
            req.body
        );

        if (!seat) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Seat not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Seat updated successfully",
            data: seat
        });
    } catch (error) {
        return res.status(400).json({
            ...errorResponseBody,
            message: "Failed to update seat",
            err: error
        });
    }
};

export const replaceSeat = async (
    req: Request,
    res: Response
) => {
    try {
        const seat = await replaceSeatService(
            req.params.id as string,
            req.body
        );

        if (!seat) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Seat not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Seat replaced successfully",
            data: seat
        });
    } catch (error) {
        return res.status(400).json({
            ...errorResponseBody,
            message: "Failed to replace seat",
            err: error
        });
    }
};

export const deleteSeat = async (
    req: Request,
    res: Response
) => {
    try {
        const seat = await deleteSeatService(req.params.id as string);

        if (!seat) {
            return res.status(404).json({
                ...errorResponseBody,
                message: "Seat not found"
            });
        }

        return res.status(200).json({
            ...successResponseBody,
            message: "Seat deleted successfully",
            data: seat
        });
    } catch (error) {
        return res.status(500).json({
            ...errorResponseBody,
            message: "Failed to delete seat",
            err: error
        });
    }
};
