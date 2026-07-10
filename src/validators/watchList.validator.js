import z, { string } from "zod";

const addToWatchListSchema = z.object({
    movieId: z.string().uuid(),
    status: z.enum(["PLANNED", "WATCHING", "COMPLETED", "DROPED"] , {
        error: () =>({
            message: "status must be one of : PLANNED, WATCHING, COMPLETED, DROPED",
        }),
    }).optional(),
    rating: z.coerce.number().int("rating must be an integer").min(1).max(10).optional(),
    string: z.string().optional()
});

export { addToWatchListSchema };