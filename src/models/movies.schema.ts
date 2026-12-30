
import mongoose, { Schema, Document } from "mongoose";

export interface IMovie extends Document {
    title: string;
    description: string;
    genre: string[];
    language: string[];
    duration: number;
    releaseDate: Date;
    director: string;
    cast: string[];
    posterUrl: string;
    rating: number;
    certificate: string;
    isActive: boolean;
}

const movieSchema = new Schema<IMovie>(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        genre: {
            type: [String],
            required: true
        },

        language: {
            type: [String],
            required: true
        },

        duration: {
            type: Number,
            required: true,
            min: 1
        },

        releaseDate: {
            type: Date,
            required: true
        },

        director: {
            type: String,
            required: true,
            trim: true
        },

        cast: {
            type: [String],
            default: []
        },

        posterUrl: {
            type: String,
            required: true
        },

        rating: {
            type: Number,
            min: 0,
            max: 10,
            default: 0
        },

        certificate: {
            type: String,
            required: true,
            enum: ["U", "UA", "A", "S"]
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Indexes
movieSchema.index({ title: 1 });
movieSchema.index({ genre: 1 });
movieSchema.index({ releaseDate: -1 });

const Movie = mongoose.model<IMovie>("Movie", movieSchema);

export default Movie;
