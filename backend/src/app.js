const express = require("express");
const cookiePaeser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes')
const transactionRoutes = require("./routes/transaction.routes");
const cors = require("cors");


const app= express();

app.use(express.json());
app.use(cookiePaeser());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: "http://localhost:5500",
    credentials: true
}));


app.use('/api/auth',authRoutes);
app.use("/api/transactions", transactionRoutes);


module.exports = app;