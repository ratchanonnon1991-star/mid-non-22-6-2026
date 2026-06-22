import { prisma } from "../db/prisma.js";


export const expenseService = {};

expenseService.create = (userId, input) => {
    return prisma.expense.create({
        data: {
            userId,
            ...input
        }
    })
}

