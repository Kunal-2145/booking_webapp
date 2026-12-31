
import { z } from "zod";

const showBaseSchema = z.object({
    movieId: z.string().regex(/^[0-9a-fA-F]{24}$/, {
        message: "Invalid movie ID"
    }),

    screenId: z.string().regex(/^[0-9a-fA-F]{24}$/, {
        message: "Invalid screen ID"
    }),

    startTime: z.coerce.date(),

    endTime: z.coerce.date(),

    price: z.number().min(0),

    isActive: z.boolean().default(true)
});

export const createShowSchema = showBaseSchema.refine(
    (data) => data.endTime > data.startTime,
    {
        message: "End time must be after start time",
        path: ["endTime"]
    }
);

export const updateShowSchema = showBaseSchema
    .omit({
        movieId: true,
        screenId: true
    })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required for update"
    });

export const replaceShowSchema = createShowSchema;

export type CreateShowDTO = z.infer<typeof createShowSchema>;

export type UpdateShowDTO = z.infer<typeof updateShowSchema>;

export type ReplaceShowDTO = z.infer<typeof replaceShowSchema>;
