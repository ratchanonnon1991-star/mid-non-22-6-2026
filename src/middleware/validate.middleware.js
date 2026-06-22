import z from "zod";
import { createError } from "../utils/create-error.js";

export const validate = (schemas) => (req,res,next) => {
    if (schemas.body) {
        const result = schemas.body.safeParse(req.body)
        if (!result.success) {
            createError(400, 'validation error',z.flattenError(result.error)
        )
        }

        console.log(result.data)
    }
if (schemas.params) {
    const result = schemas.params.safeParse(req.params)
    if (!result.success) {
        createError(400, 'Provided request params parameter', z.flattenError(result.error)
    )
    }
    req.params = result.data
}

    next();
}