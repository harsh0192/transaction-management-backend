const userModel = require('../models/userModel')
const jwt = require("jsonwebtoken")
const sendEmail= require('../services/email.service')

 async function userRegisterController(req,res){
   try{
  const {email,password,name}= req.body;
  if(!email || !password ||!name){
   return res.status(400).json({
      message:"Please provide all fields"
   })
  }

  const isExists= await userModel.findOne({email:email})

  if(isExists){
   return res.status(409).json({
      message:"User Already exist with email",
      status:"failed"
   })
}

  const newUser = new userModel(
   {
      name,
      email,
      password
   }
  )



await newUser.save();

res.status(200).json({
   message:"User successfully registered",
   name,
   email,
});

sendEmail.sendRegistrationEmail(email, name)
   .catch(err => {
      console.log("Registration email error:", err);
   });




  
}
  catch(error){
   console.log("Registered Error",error);
   return res.status(500).json({
      message:"Internal error ",
      success:false
   })
  }
}
//login controller 
async function loginController(req,res){
   try{
   const {email,password}= req.body;
   if(!email || !password){
      return res.status(409).json({
         message:"Please fill both fields",
         success:false
      })
   }
     const isExist= await userModel.findOne({email}).select("+password")
     if(!isExist){
       return res.status(401).json({
        success: false,
        message: "Invalid email or password" 
      });
     }

     const isMatch= await isExist.comparePassword(password);
     if(!isMatch){
       return res.status(401).json({
        success: false,
        message: "Invalid email or password" 
      });
     }


     const token=  jwt.sign(
      {id:isExist._id},
       process.env.JWT_SECRET || "fallback_secret_key",
       {expiresIn:"2d"}
     );

     //cookie - setting jwt
     const cookies= {
       httpOnly: true,
      maxAge: 2 * 24 * 60 * 60 * 1000,
     }
   // attaching with response options
     res.cookie("token", token, cookies);

     return res.status(200).json({
      message:"Login successfully",
      success:true,
      token,
      user:{
      name: isExist.name,
      email:isExist.email,
      id:isExist._id,
      
      }
     })

     

   


   }catch(err){
   console.log("Login Error",err);
   return res.status(500).json({
      message:"Internal Error",
      success:false
   })
   
   }
}


async function logoutController(req,res){
     try{
     let userName = "User";
     if (req.user && req.user.id) {
         const user = await userModel.findById(req.user.id);
         if (user) {
            userName = user.name;
         }
      }
      res.clearCookie("token", {
         httpOnly: true,
      })
      return res.status(200).json({
         message: "Logout successful",
         success: true,
         loggedOutUser: {
            name: userName,
           
         }
      });

     }catch(err){
      return res.status(500).json({
         message:"Logout fail",
         success:false
      })


     }
}


module.exports= {
   userRegisterController,
   loginController,
   logoutController
}

