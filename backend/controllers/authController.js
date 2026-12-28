const bcrypt = require("bcryptjs");
const User = require('../models/User.js');

const register = async (req,res)=>{
    try{
        const {username, email, password} = req.body;

        if(!username || !email || !password) {
            return res.status(400).json({message: "All fields are required"});
        }

        if(password.length < 8){
            return res.status(400).json({message: "Password must be atleast 8 characters"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            id: user._id,
            username: user.username,
            email: user.email
        });
    }catch(error){
        if(error.code === 11000){
            return res.status(409).json({message: "Email already registered"});
        }

        res.status(500).json({message: "Something went wrong. Please try again later"});
    }
};

module.exports = { register };

