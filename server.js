require('dotenv').config();


const app = require('./app')
const connectdb= require('./config/db')

connectdb()



app.listen(3000,()=>{
   console.log("Server is running on port 3000");
   
})