const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      family: 4, // IPv4 force karega, jo unstable net par behtar chalta hai
      serverSelectionTimeoutMS: 5000,
    });
    console.log("MongoDB Connected Successfully ✅");
  } catch (err) {
    console.error("MongoDB connection failed ❌:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
