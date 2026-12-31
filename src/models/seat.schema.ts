
import mongoose, { Document, Schema } from "mongoose";

export interface ISeat extends Document {
    screenId: mongoose.Types.ObjectId;
    seatNumber: string;
    row: string;
    seatType: "REGULAR" | "PREMIUM" | "RECLINER";
    isActive: boolean;
}

const seatSchema = new Schema<ISeat>(
    {
        screenId: {
            type: Schema.Types.ObjectId,
            ref: "Screen",
            required: true
        },

        seatNumber: {
            type: String,
            required: true,
            trim: true,
            uppercase: true
        },

        row: {
            type: String,
            required: true,
            trim: true,
            uppercase: true
        },

        seatType: {
            type: String,
            enum: ["REGULAR", "PREMIUM", "RECLINER"],
            required: true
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

// Seat number must be unique within a screen.
seatSchema.index(
    { screenId: 1, seatNumber: 1 },
    { unique: true }
);

const Seat = mongoose.model<ISeat>("Seat", seatSchema);

export default Seat;
