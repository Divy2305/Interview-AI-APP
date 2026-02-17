import express, { response } from "express";
import db from "../db.js";
import jwt from "jsonwebtoken";
import { login , logout } from "../controllers/authController.js";


const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // check existing email
    const [existing] = await db.execute(
      "SELECT UserID FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // insert new user
    await db.execute(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password]
    );

    res.status(201).json({ message: "Signup successful" });

  } catch (err) {
    console.error("SIGNUP DB ERROR 👉", err);   // prints REAL DB error
    res.status(500).json({ message: "Database error" });
  }
});


router.get("/me", async (req, res) => {
  try {

    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "SECRET_KEY"
    );

    const [rows] = await db.execute(
      "SELECT UserID, name, email FROM users WHERE UserID = ?",
      [decoded.id]
    );

    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(rows[0]);

  } catch (err) {
    console.error("ME ROUTE ERROR 👉", err.message);
    res.status(401).json({ message: "Invalid session" });
  }
});

router.get("/authentication", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Not logged in" });

    jwt.verify(token, process.env.JWT_SECRET || "SECRET_KEY");
    res.json({ message: "Authenticated" });
  } catch (err) {
    res.status(401).json({ message: "Invalid session" });
  }
});

router.post("/login", login);
router.post("/logout", logout);

export default router;
