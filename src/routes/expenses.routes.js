import { Router } from "express";
import { authenticate } from "../middleware/authenticate.middleware.js";
import { expensesController } from "../controllers/expenses.controller.js";
import { checkRole } from "../middleware/check-role.js";
import { validate } from "../middleware/validate.middleware.js";
import { createExpenseSchema, updateExpenseSchema } from "../schemas/expense.schema.js";
import { intIdSchema } from "../schemas/common.schema.js";

export const expensesRouter = Router()

expensesRouter.use(authenticate)
// expensesRouter.use(checkRole('EXPENSE | INCOME'))

expensesRouter.post('/',
    validate({body: createExpenseSchema}), expensesController.create)

    expensesRouter.put(
        '/:expenseId'
        , validate({body: updateExpenseSchema, params:intIdSchema}), expensesController.update)