
import { Router } from "express";

import {
    createSeat,
    bulkCreateSeats,
    getAllSeats,
    getSeatById,
    updateSeat,
    replaceSeat,
    deleteSeat
} from "../controllers/seat.controller.js";

import {
    validateCreateSeat,
    validateUpdateSeat,
    validateReplaceSeat,
    validateBulkCreateSeats
} from "../middlewares/seat.middleware.js";

const router = Router();

router.post("/", validateCreateSeat, createSeat);

router.post("/bulk", validateBulkCreateSeats, bulkCreateSeats);

router.get("/", getAllSeats);

router.get("/:id", getSeatById);

router.patch("/:id", validateUpdateSeat, updateSeat);

router.put("/:id", validateReplaceSeat, replaceSeat);

router.delete("/:id", deleteSeat);

export default router;
