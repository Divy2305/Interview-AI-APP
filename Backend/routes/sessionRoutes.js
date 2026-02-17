import express from "express";
import jwt from "jsonwebtoken";
import Session from "../models/session.js";
import { generateQuestions } from "../services/gemini.js";
import {  saveAndEvaluateAnswer , revealEvaluation ,loadMoreQuestions } from "../controllers/sessionController.js";



const router = express.Router();

/* CREATE NEW SESSION */
router.post("/create", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token)
      return res.status(401).json({ message: "Unauthorized: No token" });

    let user;
    try {
      user = jwt.verify(token, process.env.JWT_SECRET || "SECRET_KEY");
    } catch {
      return res.status(403).json({ message: "Invalid token" });
    }

    const { role, difficulty, topics, count, questionStyle } = req.body;

    if (!role || !topics)
      return res.status(400).json({ message: "Missing fields" });

    const sessionId = `sess_${Date.now()}`;

    const topicList = Array.isArray(topics)
      ? topics
      : topics.split(",").map(t => t.trim());

    await Session.create({
      sessionId,
      userId: user.id,
      role,
      difficulty,
      topics: topicList,
      questionStyle,
      status: "generating",
    });

    res.json({
      message: "Interview is being prepared...",
      sessionId,
    });

    /* BACKGROUND AI TASK */
    (async () => {
      try {
        console.log(`🧠 Generating AI for ${sessionId}...`);

        const questions = await generateQuestions({
          role,
          difficulty,
          topics: topicList,
          questionStyle,
          count,
        });

        await Session.findOneAndUpdate(
          { sessionId },
          {
            questions,
            status: "ready",
          }
        );

        console.log(`✅ Session ${sessionId} ready`);
      } catch (err) {
        console.error(`❌ AI Fail for ${sessionId}:`, err.message);

        await Session.findOneAndUpdate(
          { sessionId },
          { status: "failed" }
        );
      }
    })();

  } catch (err) {
    console.error("Critical Route Error:", err);
    if (!res.headersSent)
      res.status(500).json({ message: "Server Error" });
  }
});



router.get("/history", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.json([]);

    const user = jwt.verify(token, process.env.JWT_SECRET);

    const sessions = await Session.find({ userId: user.id })
      .sort({ createdAt: -1 });

    res.json(sessions);
  } catch (err) {
    console.error(err);
    res.json([]);
  }
});
router.delete("/delete/:sessionId", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const user = jwt.verify(token, process.env.JWT_SECRET);

    const { sessionId } = req.params;

    const deleted = await Session.findOneAndDelete({
      sessionId,
      userId: user.id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Session not found" });
    }

    res.json({ message: "Session deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
});


/* GET SESSION BY ID */
router.get("/:sessionId", async (req, res) => {
  try {
    const { sessionId } = req.params;

    const session = await Session.findOne({ sessionId });

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    res.json(session);
  } catch (err) {
    console.error("Fetch session error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/answer", saveAndEvaluateAnswer);
router.post("/evaluate", revealEvaluation);
router.post("/load-more", loadMoreQuestions);


export default router;
