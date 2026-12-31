
import { z } from "zod";

export const createScreenSchema = z.object({
    theatreId: z.string().regex(/^[0-9a-fA-F]{24}$/, {
        message: "Invalid theatre ID"
    }),

    screenNumber: z.number().int().min(1),

    screenName: z.string().trim().min(1),

    screenType: z.enum(["2D", "3D", "IMAX", "4DX"]),

    totalSeats: z.number().int().min(1),

    isActive: z.boolean().default(true)
});

export const updateScreenSchema = createScreenSchema
    .omit({ theatreId: true })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required for update"
    });

export const replaceScreenSchema = createScreenSchema;

export type CreateScreenDTO = z.infer<typeof createScreenSchema>;

export type UpdateScreenDTO = z.infer<typeof updateScreenSchema>;

export type ReplaceScreenDTO = z.infer<typeof replaceScreenSchema>;
