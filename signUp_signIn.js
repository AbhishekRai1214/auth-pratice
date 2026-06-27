const express = require("express");
import {userModel} from './models';
const app = express();
const PORT = 5000;
const mongoose = require('mongoose');

app.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }


    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);


    const newUser = new UserModel({
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();

  
    const token = genToken(newUser._id);

 
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "Strict",
      secure: false, 
    });

    return res.status(201).json({
      message: "Signup successful",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});


app.get('/signIn',(res,req)=>{

    try{
   const username = req.body.username;
   const password = req.body.password;

   const userexist = userModel.findOne({username});
   if(!userexits){
    return res.status(400).json({message: "User doesnot exits"});
   }
   const isMatch = bcrypt.compare(password,user.password);
   if(!isMatch){
     return res.status(400).json({message: "Incorrect password"});
   }

   const token = genToken(user._id);

      res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, 
      sameSite: "Strict",
      secure: false, 
    });

    return res.status(200).json({ message: "Login successful", user });
  }catch(error){
    console.error("SignIn error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});



app.listen(PORT,()=>{
    console.log(`Server start at port ${PORT}`);
})