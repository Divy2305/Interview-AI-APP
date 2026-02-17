import { motion } from "framer-motion";

export default function EvaluationPanel({ result }) {
  return (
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

      <p className="italic text-[#576238] mt-2">{result.tip}</p>

      <div className="mt-3 pt-2 border-t text-right text-[#544349]">
        Overall Score: <b>{result.totalScore}</b>
      </div>
    </motion.div>
  );
}

