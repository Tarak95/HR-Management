const {model}= require('mongoose');
const User = require('../models/userScema')
const bcrypt = require('bcrypt')


let registrationController = async (req,res)=>{
    const { username,email,password} = req.body;
   
   try {
    const existingUser = await User.findOne({email: email});

   if (existingUser) {
    return res.status(400).json({
        Succes: false,
        Massage: "Email Exist",
    }); 

   }

   const hash = bcrypt.hashSync(password,10);

   let creatUser = new User({
    username: username,
    email: email,
    password: hash
   });


   await creatUser.save();
   res.send({
    id: creatUser._id,
    username: creatUser.username,
    email: creatUser.email
   });}
   
   catch (error){ 
    console.log(error);
    res.status(500).json({
        Succes: false,
        Massage: "Server Error"
    })
   }
}


module.exports = {registrationController}