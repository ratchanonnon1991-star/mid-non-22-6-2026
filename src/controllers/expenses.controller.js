import { expenseService } from "../service/expense.service.js"

export const expensesController = {}

expensesController.create = async(req,res) => {
    const expense = await expenseService.create(req.user.sub, req.body)
    console.log(expense)
    res.status(200).json({expense})
}

expensesController.update = async (req,res) => {}