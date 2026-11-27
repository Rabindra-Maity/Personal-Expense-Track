const express = require("express");
const authMiddleware = require('../middleware/auth.middleware')
const transactionController = require('../controller/transaction.controller')
const router = express.Router();

router.post('/',authMiddleware , transactionController.createTransaction);

router.get('/getAll',authMiddleware,transactionController.getAllTransaction);

router.get('/:id',authMiddleware, transactionController.getSingleTransaction)

router.put('/:id',authMiddleware, transactionController.updateTransaction)

router.delete('/:id',authMiddleware ,transactionController.deleteTransaction)

module.exports = router;   