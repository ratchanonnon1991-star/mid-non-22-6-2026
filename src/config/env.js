import z, { coerce } from "zod";

const envSchema = z.object({
    PORT: coerce.number().int().positive().max(65535),
    DATABASE_URL: z.url(),
    JWT_SECRET: z.string().min(32),
    JWT_EXPIRES_IN: z.coerce.number().int().positive()
})

const result = envSchema.safeParse(process.env)
if (!result.success) {
    console.log('ENV validate failed')
    console.log(z.prettifyError(result.error))
    process.exit(1)
}

export const env = result.data