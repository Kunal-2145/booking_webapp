
import mongoose, { Document, Schema } from "mongoose";

export interface IScreen extends Document {
    theatreId: mongoose.Types.ObjectId;
    screenNumber: number;
    screenName: string;
    screenType: string;
    totalSeats: number;
    isActive: boolean;
}

const screenSchema = new Schema<IScreen>(
    {
        theatreId: {
            type: Schema.Types.ObjectId,
            ref: "Theatre",
            required: true
        },

        screenNumber: {
            type: Number,
            required: true,
            min: 1
        },

        screenName: {
            type: String,
            required: true,
            trim: true
        },

        screenType: {
            type: String,
            required: true,
            enum: ["2D", "3D", "IMAX", "4DX"]
        },

        totalSeats: {
            type: Number,
            required: true,
            min: 1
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

// A screen number must be unique within a particular theatre.
screenSchema.index(
    { theatreId: 1, screenNumber: 1 },
    { unique: true }
);

const Screen = mongoose.model<IScreen>("Screen", screenSchema);

export default Screen;
