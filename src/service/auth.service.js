import { email } from "zod"
import { hashService } from "./hash.service.js"
import { userService } from "./user.service.js"
import { createError } from "../utils/create-error.js"
import { jwtService } from "./jwt.service.js"

export const authService = {}

authService.register = async (input) => {
    const hash = await hashService.hash(input.password)
    await userService.create({email: input.email, passwordHash: hash, name: input.name})
}

authService.login = async(email,password) => {
    const user = await userService.findByEmail(email)
    if (!user) {
createError(401, 'Invalid email or password')
    }

    const isMatch = await hashService.compare(password, user.passwordHash)
    if (!isMatch) {
        createError(401,'invalid credentials')
    }


const access_token = jwtService.sign({
    sub:user.id,
    email:user.email,
    type: user.type
})

const {passwordHash:_, ...userWithOutPassword} = user;

return {access_token, user:userWithOutPassword}
}

