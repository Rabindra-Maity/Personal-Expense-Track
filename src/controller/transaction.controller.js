const transactionModel = require('../models/transaction.model');

async function createTransaction(req,res){
    try{
   
        const {title , amount , type , category , date , note} = req. body;
      
         if(!title || !amount || !type || !category){
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
         }

         if(Number(amount) <=0 || !Number.isFinite(Number(amount))){
            return res.status(400).json({
                success : false,
                message: "Amount must be a valid positive number"
            });
         }

        if(!["income","expense"].includes(type)){
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }
        const transaction = await transactionModel.create({
            user: req.user.id,
            title,
            amount: Number(amount),
            type,
            category,
            date: date || Date.now(),
            note
        });

        return res.status(201).json({
            success: true,
            message: "Transaction created successfully",
            transaction
        });

    }catch(error){
       return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getAllTransaction(req,res){

    try{

    }catch(err){
        
    }
}


module.exports ={createTransaction}