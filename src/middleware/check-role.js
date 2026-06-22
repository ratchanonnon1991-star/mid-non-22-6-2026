import { createError } from "../utils/create-error.js";

export const checkRole = 
(...allowedRoles) =>
(req,res,next) => {
    const userRole = req.user.role;
    if (!allowedRoles.includes(userRole)) {
        createError(400, 'unauthorized')
    }
    next()
}