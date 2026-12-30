import mongoose, { Schema, Document } from "mongoose";

export interface ITheatre extends Document {
    name: string;
    location: string;
    city: string;
    address: string;
    pincode: string;
    totalScreens: number;
    facilities: string[];
    isActive: boolean;
}

const theatreSchema = new Schema<ITheatre>(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        city: {
            type: String,
            required: true,
            trim: true
        },

        address: {
            type: String,
            required: true,
            trim: true
        },
        pincode: {
            type: String,
            required: true,
            match: /^\d{6}$/
        },
        totalScreens: {
            type: Number,
            required: true,
            min: 1
        },

        facilities: {
            type: [String],
            default: []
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

const Theatre = mongoose.model<ITheatre>("Theatre", theatreSchema);

export default Theatre;