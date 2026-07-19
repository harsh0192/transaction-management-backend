const mongoose= require('mongoose')

// a single suer can have multiple accounts 

const accountSchema= new mongoose.Schema({


   user:{
     type: mongoose.Schema.Types.ObjectId,
     ref: "user",
     required:[true,"Account must be associated with a user"],
     index:true
   },
   status:{
      enum:{
         values:["ACTIVE","FROZEN","CLOSED"],
         message:"Status can be either Active , Frozen or Closed"
      },
      currency:{
         type:String,
         required:[true,"Currency is required"],
         default:"INR"
      },
     // do not include balance directly
   }


},{
   timestamps:true
}
)

accountSchema.index

const accountModel= mongoose.model("account",accountSchema)

module.exports=accountModel;