import e from "express";
import db from "../db.js";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email.trim().toLowerCase()]
    );

    if (rows.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = rows[0];

    if (user.password !== password)
      return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user.UserID, email: user.email },
      process.env.JWT_SECRET || "SECRET_KEY",
      { expiresIn: "30d" }
    );

    res.cookie("Userid", user.UserID, {
      httpOnly: true,
      secure: false, // change to true when using HTTPS
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

   res.cookie("token", token, {
    httpOnly: true,
    secure: false,        // must be false in localhost
    sameSite: "Lax",      // important
    maxAge: 30 * 24 * 60 * 60 * 1000,
   });

    res.json({ message: "Login successful" });
    console.log("Cookies 👉", req.cookies);


  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


export const logout = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
};
