import { boolean, object } from "zod";
import { flattenError } from "zod/v4/core";

export const validateRequest =  (schema) => {
    return (req , res , next) =>{
        const result = schema.safeParse(req.body);

        if (!result.success) {
            const formatted = result.error.format();

            const flattenErrors = Object.values(formatted)
            .flat()
            .filter(Boolean)
            .map((err) => err._errors)
            .flat();

            console.log(flattenErrors);
            


            return res.status(400).json({message: flattenErrors.join(", ")});
        }

        next();
    }
}