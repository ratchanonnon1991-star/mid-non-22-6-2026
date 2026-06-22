import express from 'express'
import 'dotenv/config'
import { env } from './config/env.js'
import { notFoundMiddleware } from './middleware/not-found.middleware.js'
import { errorMiddleware } from './middleware/error.middleware.js'
import { authRouter } from './routes/auth.routes.js'
import { expensesRouter } from './routes/expenses.routes.js'


const app = express()

app.use(express.json())

app.use('/auth', authRouter)
app.use('/expenses', expensesRouter)

app.use(notFoundMiddleware)
app.use(errorMiddleware)

app.listen(env.PORT, (error) => {
    if (error) {console.error(error)
process.exit(1)}
console.log(`Server running on port: ${env.PORT}`)
})