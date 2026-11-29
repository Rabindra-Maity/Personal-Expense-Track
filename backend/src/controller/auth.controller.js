const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs')

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
};

async function registerUser(req , res){

    const {username , email , password} = req.body;

    const isAlreadyExists = await userModel.findOne({
        $or : [
            {username},
            {email}
        ]
    })

    if(isAlreadyExists){
        return res.status(409).json({message : "User already exists"})
    }

    const hash  = await bcrypt.hash(password , 10);

    const user = await userModel.create({
        username,
        email,
        password : hash
    })

   const token = jwt.sign(
    {
        id: user._id,
        role: user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    }
);

    res.cookie("token", token,cookieOptions);

    res.status(201).json({
        message : "User registered successfully",
        user:{
            id : user._id,
            username : user.username,
            email : user.email
        }
    })
}

async function login(req ,res){

    const {username , email , password} = req.body;
    
    const user = await userModel.findOne({
        $or : [
            {username},
            { email }
        ]
    })

    if(!user) {
        return res.status(401).json({
            message : "Invalid credintials"
        })
    }

    const isPasswordvalid = await bcrypt.compare(password , user.password);


    if(!isPasswordvalid){
        return res.status(401).json({
            message : "Invalid credentials"
        })
    }

    const token = jwt.sign(
    {
        id: user._id,
        role: user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    }
);


    res.cookie("token", token ,cookieOptions)

    res.status(200).json({
        message : "logged in successfully",
        user :{
            id : user._id,
            username : user.username,
            email : user.email
        }
    })
}

async function logout(req, res){
    res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax"
});
    res.status(200).json({message : "user logged out successfully"})
}

module.exports = {registerUser , login , logout}