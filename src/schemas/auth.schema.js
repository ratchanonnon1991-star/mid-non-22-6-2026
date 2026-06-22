import z, { email } from "zod";

const passwordSchemas = z.string().regex(/^[0-9a-zA-Z]{6,}$/)

export const registerSchema = z.object({
    email: z.email('invalidate email address'),
    password: passwordSchemas,
    name: z.string().regex(/^[a-zA-Z_-]{1,}$/).optional()
})

export const loginSchema = z.object({
    email: z.email('invalidate email address'),
    password: z.string('password must be string').min(6),
})