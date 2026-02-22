const mongoose = require("mongoose");

const connectDb = async (url) => {
  try {
     return await mongoose.connect(url);
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  } 
};

module.exports = connectDb;
