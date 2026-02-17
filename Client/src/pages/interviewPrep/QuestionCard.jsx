import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

export default function QuestionCard({ q, index, sessionID }) {
  const [answer, setAnswer] = useState(q.userAnswer || "");
  const [locked, setLocked] = useState(!!q.userAnswer);
  const [result, setResult] = useState(null);

  const [saving, setSaving] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [showHint, setShowHint] = useState(false);

  /* ================= SAVE ANSWER ================= */
  const saveAnswer = async () => {
    if (!answer.trim()) {
      alert("Answer cannot be empty");
      return;
    }
    if (locked || saving) return;

    try {
      setSaving(true);

      await axios.post(
        "http://localhost:5000/api/session/answer",
        {
          sessionId: sessionID,
          questionIndex: index,
          answer,
        },
        { withCredentials: true }
      );

      setLocked(true);
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save answer");
    } finally {
      setSaving(false);
    }
  };

  /* ================= EVALUATE ================= */
  const evaluate = async () => {
    if (!locked || evaluating) return;

    try {
      setEvaluating(true);

      const res = await axios.post(
        "http://localhost:5000/api/session/evaluate",
        { sessionId: sessionID, questionIndex: index },
        { withCredentials: true }
      );

      setResult(res.data);
    } catch (err) {
      console.error("Evaluation failed:", err);
      alert("Failed to evaluate");
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border shadow-xl backdrop-blur-xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.55)",
        borderColor: "#54434933",
      }}
    >
      {/* HEADER */}
      <div className="px-6 py-4 border-b" style={{ borderColor: "#54434922" }}>
        <h3 className="font-semibold text-lg text-[#544349]">
          Question {index + 1}
        </h3>
        <p className="text-sm mt-1 text-[#576238]">{q.question}</p>
      </div>

      {/* BODY */}
      <div className="p-6">
        {/* ANSWER BOX */}
        <textarea
          disabled={locked}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Write your answer here..."
          className="w-full p-4 rounded-xl border outline-none text-sm resize-none"
          rows={5}
          style={{
            borderColor: "#54434944",
            background: locked ? "#f5f1ea" : "rgba(255,255,255,0.8)",
          }}
        />

        {/* HINT PANEL */}
        <AnimatePresence>
          {showHint && q.evaluationNote && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-4 p-3 rounded-xl border text-sm"
              style={{
                borderColor: "#e6d3a3",
                background: "#fffaf0",
                color: "#6b5a2b",
              }}
            >
              <b>Hint:</b> {q.evaluationNote}
            </motion.div>
          )}
        </AnimatePresence>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-4">

          {/* SAVE */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={saveAnswer}
            disabled={locked || saving}
            className="flex-1 py-2 rounded-xl shadow font-medium transition"
            style={{
              background: locked ? "#b8b0a7" : "#544349",
              color: "#f3e7d9",
              cursor: locked ? "not-allowed" : "pointer",
              opacity: saving ? 0.85 : 1,
            }}
          >
            {saving ? "Saving..." : locked ? "Saved " : "Save"}
          </motion.button>

          {/* EVALUATE */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={evaluate}
            disabled={!locked || evaluating}
            className="flex-1 py-2 rounded-xl border font-medium transition"
            style={{
              borderColor: "#54434955",
              background: "#ffffff",
              color: "#544349",
              opacity: !locked ? 0.5 : evaluating ? 0.7 : 1,
              cursor: !locked ? "not-allowed" : "pointer",
            }}
          >
            {evaluating ? "Evaluating..." : "Evaluate"}
          </motion.button>

          {/* HINT */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowHint(!showHint)}
            disabled={!q.evaluationNote}
            className="flex-1 py-2 rounded-xl border font-medium transition"
            style={{
              borderColor: "#54434955",
              background: "#fffaf3",
              color: "#544349",
              opacity: q.evaluationNote ? 1 : 0.4,
            }}
          >
            {showHint ? "Hide Hint" : "Hint "}
          </motion.button>
        </div>

        {/* RESULT PANEL */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 rounded-xl border text-sm"
              style={{
                borderColor: "#54434933",
                background: "rgba(255,255,255,0.65)",
              }}
            >
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-[#544349]">
                  Rating: {result.rating} / 5
                </span>
                <span className="font-semibold text-[#576238]">
                  Score: {result.score}
                </span>
              </div>

              <p>
                <b>Strength:</b>{" "}
                {result.strengths?.length ? result.strengths.join(", ") : "—"}
              </p>

              <p>
                <b>Missing:</b>{" "}
                {result.missing?.length ? result.missing.join(", ") : "—"}
              </p>

              <p className="italic mt-2 text-[#576238]">{result.tip}</p>

              <div className="mt-3 pt-2 border-t text-right text-[#544349]">
                Overall Score: <b>{result.totalScore}</b>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
