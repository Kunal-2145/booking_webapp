
import Screen from "../models/screen.schema.js";

import type {
    CreateScreenDTO,
    UpdateScreenDTO,
    ReplaceScreenDTO
} from "../validators/screen.validator.js";

export const createScreenService = async (
    screenData: CreateScreenDTO
) => {
    return await Screen.create(screenData);
};

export const getAllScreensService = async () => {
    return await Screen.find().populate("theatreId", "name city location");
};

export const getScreenByIdService = async (
    screenId: string
) => {
    return await Screen.findById(screenId)
        .populate("theatreId", "name city location");
};

export const updateScreenService = async (
    screenId: string,
    screenData: UpdateScreenDTO
) => {
    return await Screen.findByIdAndUpdate(
        screenId,
        screenData,
        {
            new: true,
            runValidators: true
        }
    );
};

export const replaceScreenService = async (
    screenId: string,
    screenData: ReplaceScreenDTO
) => {
    return await Screen.findOneAndReplace(
        { _id: screenId },
        screenData,
        {
            new: true,
            runValidators: true
        }
    );
};

export const deleteScreenService = async (
    screenId: string
) => {
    return await Screen.findByIdAndDelete(screenId);
};
