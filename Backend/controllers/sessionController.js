import Session from "../models/session.js";
import { checkAnswerWithLLM , generateQuestions} from "../services/gemini.js";


/* ================= SAVE ANSWER (LOCK + SILENT LLM) ================= */

export const saveAndEvaluateAnswer = async (req, res) => {
  try {
    const { sessionId, questionIndex, answer } = req.body;

    if (!sessionId || questionIndex === undefined) {
      return res.status(400).json({ message: "Missing data" });
    }

    const session = await Session.findOne({ sessionId });
    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    const question = session.questions[questionIndex];
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    /* 🔒 Prevent re-save */
    if (question.userAnswer && question.userAnswer.length > 0) {
      return res.status(400).json({ message: "Answer already saved (locked)" });
    }

    /* Save answer */
    question.userAnswer = answer;

    /* ===== Silent LLM Evaluation ===== */
    try {
      const llm = await checkAnswerWithLLM({
        question: question.question,
        modelAnswer: question.modelAnswer,
        userAnswer: answer,
      });

      question.score = (llm.rating || 0) * 20;
      question.strengths = llm.strengths || [];
      question.missingConcepts = llm.missing || [];
      question.improvementTip = llm.tip || "";
      question.evaluated = true;

    } catch (err) {
      console.log("LLM failed → marking pending");

      question.score = null;
      question.strengths = [];
      question.missingConcepts = [];
      question.improvementTip = "Evaluation pending";
      question.evaluated = false;
    }

    /* ===== Update session total score ===== */
    const scored = session.questions.filter(q => q.score !== null);
    if (scored.length > 0) {
      session.totalScore =
        Math.round(scored.reduce((a, b) => a + b.score, 0) / scored.length);
    }

    await session.save();

    /* ❌ DO NOT send marks here */
    res.json({
      message: "Answer saved successfully",
      locked: true,
    });

  } catch (err) {
    console.error("Save error:", err);
    res.status(500).json({ message: "Failed to save answer" });
  }
};


/* ================= REVEAL EVALUATION ================= */

export const revealEvaluation = async (req, res) => {
  try {
    const { sessionId, questionIndex } = req.body;

    const session = await Session.findOne({ sessionId });
    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    const q = session.questions[questionIndex];
    if (!q) {
      return res.status(404).json({ message: "Question not found" });
    }

    if (!q.userAnswer) {
      return res.status(400).json({ message: "Answer not saved yet" });
    }

    res.json({
      rating: Math.round((q.score || 0) / 20),
      score: q.score,
      strengths: q.strengths || [],
      missing: q.missingConcepts || [],
      tip: q.improvementTip || "",
      totalScore: session.totalScore || 0,
    });

  } catch (err) {
    console.error("Reveal error:", err);
    res.status(500).json({ message: "Failed to reveal evaluation" });
  }
};


export const loadMoreQuestions = async (req, res) => {
  try {
    const { sessionId } = req.body;

    const session = await Session.findOne({ sessionId });
    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    /* Generate 5 more using same config */
    const newQuestions = await generateQuestions({
      role: session.role,
      difficulty: session.difficulty,
      topics: session.topics,
      questionStyle: session.questionStyle,
      count: 5,
    });

    /* Append */
    session.questions.push(
      ...newQuestions.map((q) => ({
        question: q.question,
        modelAnswer: q.modelAnswer,
      }))
    );

    await session.save();

    res.json(session);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load more questions" });
  }
};