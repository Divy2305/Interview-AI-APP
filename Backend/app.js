import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import authRoutes from "./routes/AuthRoutes.js";
import connectMongo from "./mongo.js";

import sessionRoutes from "./routes/sessionRoutes.js";





dotenv.config(); // Load environment variables

// 🔹 Create app FIRST
const app = express();
connectMongo(); // Connect to MongoDB

// 🔹 Middlewares
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,
  })
);


// 🔹 Routes
app.use("/api/auth", authRoutes);
app.use("/api/session", sessionRoutes);


// 🔹 Test route (optional)
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// 🔹 Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
