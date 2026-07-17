import z, { string } from "zod";

const addToWatchListSchema = z.object({
    movieId: z.string().cuid(),
    status: z.enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"] , {
        error: () => ({
            message: "status must be one of: PLANNED, WATCHING, COMPLETED, DROPPED",
        }),
    }).optional(),
    rating: z.coerce.number().int("rating must be an integer").min(1).max(10).optional(),
    notes: z.string().optional(),
});

export { addToWatchListSchema };