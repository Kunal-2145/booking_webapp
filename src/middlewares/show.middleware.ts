
import type{ Request, Response, NextFunction } from "express";

import {
    createShowSchema,
    updateShowSchema,
    replaceShowSchema
} from "../validators/show.validator.js";

export const validateCreateShow = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = createShowSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Show validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};

export const validateUpdateShow = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = updateShowSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Show validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};

export const validateReplaceShow = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const result = replaceShowSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Show validation failed",
            err: result.error.flatten(),
            data: {}
        });
    }

    req.body = result.data;
    next();
};
