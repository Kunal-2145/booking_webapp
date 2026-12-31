
import type{ Request, Response, NextFunction } from "express";

import {
    createSeatSchema,
    updateSeatSchema,
    replaceSeatSchema,
    bulkCreateSeatsSchema
} from "../validators/seat.validator.js";

export const validateCreateSeat = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = createSeatSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Seat validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};

export const validateUpdateSeat = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = updateSeatSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Seat validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};

export const validateReplaceSeat = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = replaceSeatSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Seat validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};

export const validateBulkCreateSeats = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = bulkCreateSeatsSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Bulk seat validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};
