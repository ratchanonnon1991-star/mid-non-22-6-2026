import z from "zod";

export const createExpenseSchema = z.object({
    title: z.string('title must be string').trim().min(1,'title is request'),
    amount: z.number('amount must be number'),
    type: z.enum(['EXPENSE', 'INCOME']),
    transactionDate: z.iso.date('invalid ISO date format').optional(),
    note: z.string('note must be string').optional(),
    createdAt: z.iso.date('invalid ISO date format').optional(),
    updatedAt: z.iso.date('invalid ISO date format').optional()
})

export const updateExpenseSchema = createExpenseSchema.partial()