import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
  question: String,
  modelAnswer: String,

  coreConcepts: { type: [String], default: [] },
  optionalConcepts: { type: [String], default: [] },
  evaluationNote: { type: String, default: "" },

  userAnswer: { type: String, default: "" },
  feedback: { type: String, default: "" },
  score: { type: Number, default: null },
  tip:{ type: String, default: "" },
  strengths: { type: [String], default: [] },
  missingConcepts: { type: [String], default: [] },
  evaluated: { type: Boolean, default: false },
});

const SessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  userId: Number,

  role: String,
  difficulty: String,
  topics: [String],

  questionStyle: {
    type: String,
    default: "technical",
  },

  status: {
    type: String,
    default: "generating",
  },

  questions: [QuestionSchema],

  totalScore: { type: Number, default: null },

  currentQuestionIndex: { type: Number, default: 0 },
  evaluationStatus: { type: String, default: "pending" },

  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Session", SessionSchema);
