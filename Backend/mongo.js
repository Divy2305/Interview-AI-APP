import mongoose from "mongoose";

const connectMongo = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ai_interview");

    console.log("MongoDB connected ⚡");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};

export default connectMongo;
