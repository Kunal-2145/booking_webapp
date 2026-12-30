import { z } from "zod";

export const createMovieSchema = z.object({
    title: z.string().min(1, "Movie title is required"),

    description: z.string().min(1, "Description is required"),

    genre: z.array(z.string()).min(1),

    language: z.array(z.string()).min(1),

    duration: z.number().positive(),

    releaseDate: z.coerce.date(),

    director: z.string().min(1),

    cast: z.array(z.string()).min(1),

    posterUrl: z.string().url(),

    rating: z.number().min(0).max(10),

    certificate: z.enum(["U", "UA", "A", "S"])
});


export const updateMovieSchema = createMovieSchema.partial();

export type CreateMovieDTO = z.infer<typeof createMovieSchema>;

export type UpdateMovieDTO = z.infer<typeof updateMovieSchema>;