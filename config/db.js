const mongoose = require('mongoose');
async function connectdb() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(" Connected successfully with DB");
  } catch (err) {
    console.error(" Failed to connect to DB:", err.message);
    process.exit(1); 
  }
}
module.exports = connectdb;