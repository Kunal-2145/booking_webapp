import { z } from "zod";

export const createTheatreSchema = z.object({
    name: z.string().trim().min(1, "Theatre name is required"),

    location: z.string().trim().min(1, "Location is required"),

    city: z.string().trim().min(1, "City is required"),

    address: z.string().trim().min(1, "Address is required"),

    pincode: z.string().regex(/^\d{6}$/, "Pincode must contain exactly 6 digits"),

    totalScreens: z.number().int().min(1, "At least one screen is required"),

    facilities: z.array(z.string()).default([]),

    isActive: z.boolean().default(true)
});


export const updateTheatreSchema = createTheatreSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required for update"
    });

export const replaceTheatreSchema = createTheatreSchema;


export type CreateTheatreDTO = z.infer<typeof createTheatreSchema>;

export type UpdateTheatreDTO = z.infer<typeof updateTheatreSchema>;