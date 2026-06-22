import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { loginSchema, registerSchema } from "../schemas/auth.schema.js";
import { authenticate } from "../middleware/authenticate.middleware.js";


const authRouter = Router()

authRouter.post('/register',validate({body: registerSchema}), authController.register)

authRouter.post('/login',validate({body: loginSchema}), authController.login)

authRouter.get('/me',authenticate, authController.getme)

export {authRouter}