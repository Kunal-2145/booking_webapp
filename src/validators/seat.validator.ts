
import { z } from "zod";

export const createSeatSchema = z.object({
    screenId: z.string().regex(/^[0-9a-fA-F]{24}$/, {
        message: "Invalid screen ID"
    }),

    seatNumber: z.string().trim().min(1),

    row: z.string().trim().min(1),

    seatType: z.enum(["REGULAR", "PREMIUM", "RECLINER"]),

    isActive: z.boolean().default(true)
});

export const updateSeatSchema = createSeatSchema
    .omit({ screenId: true })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required for update"
    });

export const replaceSeatSchema = createSeatSchema;

export const bulkCreateSeatsSchema = z.object({
    screenId: z.string().regex(/^[0-9a-fA-F]{24}$/, {
        message: "Invalid screen ID"
    }),

    seats: z.array(
        z.object({
            seatNumber: z.string().trim().min(1),
            row: z.string().trim().min(1),
            seatType: z.enum(["REGULAR", "PREMIUM", "RECLINER"])
        })
    ).min(1)
});

export type CreateSeatDTO = z.infer<typeof createSeatSchema>;

export type UpdateSeatDTO = z.infer<typeof updateSeatSchema>;

export type ReplaceSeatDTO = z.infer<typeof replaceSeatSchema>;

export type BulkCreateSeatsDTO = z.infer<typeof bulkCreateSeatsSchema>;
