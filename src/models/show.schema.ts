
import mongoose, { Document, Schema } from "mongoose";

export interface IShow extends Document {
    movieId: mongoose.Types.ObjectId;
    screenId: mongoose.Types.ObjectId;
    startTime: Date;
    endTime: Date;
    price: number;
    isActive: boolean;
}

const showSchema = new Schema<IShow>(
    {
        movieId: {
            type: Schema.Types.ObjectId,
            ref: "Movie",
            required: true
        },

        screenId: {
            type: Schema.Types.ObjectId,
            ref: "Screen",
            required: true
        },

        startTime: {
            type: Date,
            required: true
        },

        endTime: {
            type: Date,
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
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

const Show = mongoose.model<IShow>("Show", showSchema);

export default Show;
