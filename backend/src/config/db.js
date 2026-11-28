const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected successfully");

    }catch(error){
        console.log("database connection error", error);
         throw error;
    }
}

module.exports= connectDB;
