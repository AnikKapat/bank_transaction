const { Router } = require('express');
const { authMiddleware } = require('../middleware/auth.middleware');
const transactionController = require('../controllers/transactions.controller');


const transactionRoutes = Router();

// POST /api/transactions/
// Create a new transaction for the authenticated user
transactionRoutes.post("/", authMiddleware, transactionController.createTransaction)


// POST /api/transactions/system/inital-funds
// create initial funds for the system account

transactionRoutes.post("/system/initial-funds", authMiddleware, transactionController.createInitialFundsTransaction);

module.exports = transactionRoutes;
