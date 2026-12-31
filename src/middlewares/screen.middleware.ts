
import type{ Request, Response, NextFunction } from "express";

import {
    createScreenSchema,
    updateScreenSchema,
    replaceScreenSchema
} from "../validators/screen.validator.js";

export const validateCreateScreen = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = createScreenSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Screen validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};

export const validateUpdateScreen = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = updateScreenSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Screen validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};

export const validateReplaceScreen = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = replaceScreenSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Screen validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};
