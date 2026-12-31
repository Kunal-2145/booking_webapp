
import Seat from "../models/seat.schema.js";
import Screen from "../models/screen.schema.js";

import type {
    CreateSeatDTO,
    UpdateSeatDTO,
    ReplaceSeatDTO,
    BulkCreateSeatsDTO
} from "../validators/seat.validator.js";

export const createSeatService = async (
    seatData: CreateSeatDTO
) => {
    const screen = await Screen.findById(seatData.screenId);

    if (!screen) {
        throw new Error("Screen not found");
    }

    const seatCount = await Seat.countDocuments({
        screenId: seatData.screenId
    });

    if (seatCount >= screen.totalSeats) {
        throw new Error("Screen seating capacity exceeded");
    }

    return await Seat.create(seatData);
};

export const bulkCreateSeatsService = async (
    seatData: BulkCreateSeatsDTO
) => {
    const screen = await Screen.findById(seatData.screenId);

    if (!screen) {
        throw new Error("Screen not found");
    }

    const existingCount = await Seat.countDocuments({
        screenId: seatData.screenId
    });

    if (existingCount + seatData.seats.length > screen.totalSeats) {
        throw new Error("Screen seating capacity exceeded");
    }

    const seats = seatData.seats.map((seat) => ({
        ...seat,
        screenId: seatData.screenId
    }));

    return await Seat.insertMany(seats);
};

export const getAllSeatsService = async () => {
    return await Seat.find().populate(
        "screenId",
        "screenNumber screenName screenType"
    );
};

export const getSeatByIdService = async (seatId: string) => {
    return await Seat.findById(seatId).populate(
        "screenId",
        "screenNumber screenName screenType"
    );
};

export const updateSeatService = async (
    seatId: string,
    seatData: UpdateSeatDTO
) => {
    return await Seat.findByIdAndUpdate(
        seatId,
        seatData,
        {
            new: true,
            runValidators: true
        }
    );
};

export const replaceSeatService = async (
    seatId: string,
    seatData: ReplaceSeatDTO
) => {
    const screen = await Screen.findById(seatData.screenId);

    if (!screen) {
        throw new Error("Screen not found");
    }

    return await Seat.findOneAndReplace(
        { _id: seatId },
        seatData,
        {
            new: true,
            runValidators: true
        }
    );
};

export const deleteSeatService = async (seatId: string) => {
    return await Seat.findByIdAndDelete(seatId);
};
