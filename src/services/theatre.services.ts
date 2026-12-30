import Theatre from "../models/theatre.schema.js";

import type {
    CreateTheatreDTO,
    UpdateTheatreDTO
} from "../validators/theatre.validator.js";

// CREATE THEATRE
export const createTheatreService = async (
    theatreData: CreateTheatreDTO
) => {
    const theatre = await Theatre.create(theatreData);
    return theatre;
};

// GET ALL THEATRES
export const getTheatresService = async () => {
    const theatres = await Theatre.find();
    return theatres;
};

// GET THEATRE BY ID
export const getTheatreService = async (theatreId: string) => {
    const theatre = await Theatre.findById(theatreId);
    return theatre;
};

// UPDATE THEATRE (PATCH)
export const updateTheatreService = async (
    theatreId: string,
    theatreData: UpdateTheatreDTO
) => {
    const updatedTheatre = await Theatre.findByIdAndUpdate(
        theatreId,
        theatreData,
        {
            new: true,
            runValidators: true
        }
    );

    return updatedTheatre;
};

// REPLACE THEATRE (PUT)
export const replaceTheatreService = async (
    theatreId: string,
    theatreData: CreateTheatreDTO
) => {
    const replacedTheatre = await Theatre.findOneAndReplace(
        { _id: theatreId },
        theatreData,
        {
            new: true,
            runValidators: true
        }
    );

    return replacedTheatre;
};

// DELETE THEATRE
export const deleteTheatreService = async (theatreId: string) => {
    const deletedTheatre = await Theatre.findByIdAndDelete(theatreId);
    return deletedTheatre;
};