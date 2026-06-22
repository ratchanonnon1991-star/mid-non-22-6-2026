import { userService } from "../service/user.service.js";
import { createError } from "../utils/create-error.js";
import { jwtService } from "../service/jwt.service.js";

export const authenticate = async (req,res,next) => {
    const authorization = req.headers.authorization;
    if(!authorization) { 
        createError(400, 'authorization is missing')
    }
if (!authorization.startsWith('Bearer ')) {
    createError(400, 'invalid authorization scheme')
}

const token = authorization.split(' ')[1];

try {
const payload = await jwtService.verify(token);
const user = await userService.findById(payload.sub)
console.log(user)
if (!user) {
    createError(404, 'User not found')
}
req.user = payload;
} catch (err) {
if (err.name === 'TokenExpiredError') {
    createError(401, 'Token expired')
}
if (err.name === 'JsonWebTokenError') {
    createError(401, 'Invalid token')
}

throw err;
}

next();
}