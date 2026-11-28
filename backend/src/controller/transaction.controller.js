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
        const{ type , category, month , year} = req.query;

        const filter = {
            user: req.user.id
        };

        if(type) filter.type = type;
        if(category) filter.category = category;

        if(month && year) {
            const startDate = new Date(
                Number(year),
                Number(month)-1,
                1
            );

            const endDate = new Date (
                Number(year),
                Number(month),
                1
            );

            filter.date = {
                $gte : startDate,
                $lt : endDate
            };
        }


        const transactions = await transactionModel
        .find(filter)
        .sort({ date : -1});


        return res.status(200).json({
            success : true,
            count : transactions.length,
            transactions
        });

    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getSingleTransaction(req , res){

    try{
         
        const {id} = req.params;

        const transaction = await transactionModel.findOne({
            _id : id,
            user : req.user.id
        });

        if(!transaction){
            return res.status(404).json({
                success : false,
                message : "Transaction not found"
            });
        }

        return res.status(200).json({
            success: true,
            transaction
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message : error.message
        });
    }
}

async function updateTransaction(req , res){
    try{
        const {id }= req.params;
        const {title , amount , type, category, date , note} = req.body;

        const updates = {};

        if(title !== undefined) updates.title = title ;
        if(amount !== undefined) {
             if(!Number.isFinite(Number(amount)) || Number(amount)<=0){
                return res.status(400).json({
                     success: false,
                    message: "Amount must be a valid positive number"
                })
             }

             updates.amount = Number(amount);
        }

        if(type!== undefined){
            if (!["income", "expense"].includes(type)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid transaction type"
                });
            }
            updates.type = type;
        }

        if (category !== undefined) updates.category = category;
        if (date !== undefined) updates.date = date;
        if (note !== undefined) updates.note = note;

        const transaction = await transactionModel.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Transaction updated successfully",
            transaction
        });


    }catch(error){
           return res.status(500).json({
        success: false,
        message: error.message
    });
    }
}

async function deleteTransaction(req , res){
    try{

        const {id} = req.params;

        const transaction = await transactionModel.findOneAndDelete({
            _id : id,
            user : req.user.id
        });

        if(!transaction){
            return res.status(400).json({
                success : false ,
                message: "Transaction not found"
            });
        }

        return res.status(200).json({
            success: true,
            message : "Transaction deleted successfully"
        });
    }catch(error){
          return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports ={createTransaction , getAllTransaction , getSingleTransaction , updateTransaction ,deleteTransaction }