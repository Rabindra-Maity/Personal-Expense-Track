const express = require("express");
const cookiePaeser = require('cookie-parser');
const authController = require('./routes/auth.routes');
const authRoutes = require('./routes/auth.routes')
const transactionRoutes = require("../src/routes/transaction.routes");

const app= express();
app.use(express.json());
app.use(cookiePaeser());

app.use('/api/auth',authRoutes);
app.use("/api/transactions", transactionRoutes);


module.exports = app;