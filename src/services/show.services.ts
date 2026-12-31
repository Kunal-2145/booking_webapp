
import Show from "../models/show.schema.js";
import Movie from "../models/movies.schema.js";
import Screen from "../models/screen.schema.js";

import type {
    CreateShowDTO,
    UpdateShowDTO,
    ReplaceShowDTO
} from "../validators/show.validator.js";

const validateShowReferences = async (
    movieId: string,
    screenId: string
) => {
    const movie = await Movie.findById(movieId);

    if (!movie) {
        throw new Error("Movie not found");
    }

    const screen = await Screen.findById(screenId);

    if (!screen) {
        throw new Error("Screen not found");
    }
};

const checkShowOverlap = async (
    screenId: string,
    startTime: Date,
    endTime: Date,
    excludeShowId?: string
) => {
    const overlappingShow = await Show.findOne({
        screenId,
        isActive: true,
        startTime: { $lt: endTime },
        endTime: { $gt: startTime },
        ...(excludeShowId ? { _id: { $ne: excludeShowId } } : {})
    });

    if (overlappingShow) {
        throw new Error(
            "Another show is already scheduled during this time"
        );
    }
};

export const createShowService = async (
    showData: CreateShowDTO
) => {
    await validateShowReferences(
        showData.movieId,
        showData.screenId
    );

    await checkShowOverlap(
        showData.screenId,
        showData.startTime,
        showData.endTime
    );

    return await Show.create(showData);
};

export const getAllShowsService = async () => {
    return await Show.find()
        .populate("movieId")
        .populate({
            path: "screenId",
            populate: {
                path: "theatreId"
            }
        });
};

export const getShowByIdService = async (
    showId: string
) => {
    return await Show.findById(showId)
        .populate("movieId")
        .populate({
            path: "screenId",
            populate: {
                path: "theatreId"
            }
        });
};

export const updateShowService = async (
    showId: string,
    showData: UpdateShowDTO
) => {
    const existingShow = await Show.findById(showId);

    if (!existingShow) {
        return null;
    }

    const startTime = showData.startTime ?? existingShow.startTime;
    const endTime = showData.endTime ?? existingShow.endTime;

    if (endTime <= startTime) {
        throw new Error("End time must be after start time");
    }

    if (existingShow.isActive && showData.isActive !== false) {
        await checkShowOverlap(
            existingShow.screenId.toString(),
            startTime,
            endTime,
            showId
        );
    }

    const updatedShow = await Show.findByIdAndUpdate(
        showId,
        showData,
        {
            new: true,
            runValidators: true
        }
    );

    return updatedShow;
};

export const replaceShowService = async (
    showId: string,
    showData: ReplaceShowDTO
) => {
    await validateShowReferences(
        showData.movieId,
        showData.screenId
    );

    await checkShowOverlap(
        showData.screenId,
        showData.startTime,
        showData.endTime,
        showId
    );

    return await Show.findOneAndReplace(
        { _id: showId },
        showData,
        {
            new: true,
            runValidators: true
        }
    );
};

export const deleteShowService = async (
    showId: string
) => {
    return await Show.findByIdAndDelete(showId);
};
