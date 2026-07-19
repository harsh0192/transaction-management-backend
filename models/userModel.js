const mongoose= require('mongoose')
const bcrypt=require('bcrypt')

const userSchema = new mongoose.Schema({

      email:{
         type:String,
         required:true,
         trim:true,
         // have  to chnage latter 
         lowercase:true,
         unique:[true,'Email already exist'],
         match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Please type valid email address"]

      },
      name:{
         type:String,
         required:[true,"name is required to create account"],
      },
      password:{
          type:String,
         required:[true,"Password is required to create account"],
         minlength:[6,"password should contain atleast 6 character"],
         select:false,
      },
     

},{
   timestamps:true,
}
)


userSchema.pre("save",async function(){
    if(!this.isModified("password")){
      return ;
    }
      const hash= await bcrypt.hash(this.password,10);
   this.password = hash;
      
    
})


userSchema.methods.comparePassword=async function (password){
   const isMatch = await bcrypt.compare(password, this.password);
   return isMatch;
}


const userModel = mongoose.model("user",userSchema);

module.exports= userModel;
