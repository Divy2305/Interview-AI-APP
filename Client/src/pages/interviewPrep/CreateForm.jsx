import { motion } from "framer-motion";

export default function CreateForm({ form, handleChange, generateSession }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-[420px] p-8 rounded-3xl shadow-xl backdrop-blur-xl border"
      style={{
        background: "rgba(255,255,255,0.45)",
        borderColor: "#54434933",
      }}
    >
      <h2 className="text-2xl font-bold text-center mb-6">
        Create Interview Session
      </h2>

      {/* Role */}
      <div className="mb-4">
        <label className="text-sm opacity-70">Role</label>
        <input
          name="role"
          placeholder="Frontend Developer"
          value={form.role}
          onChange={handleChange}
          className="w-full mt-1 px-4 py-3 rounded-xl border outline-none focus:scale-[1.02] transition"
          style={{
            borderColor: "#54434955",
            background: "rgba(255,255,255,0.75)",
          }}
        />
      </div>

      {/* Difficulty */}
      <div className="mb-4">
        <label className="text-sm opacity-70">Difficulty</label>
        <select
          name="difficulty"
          value={form.difficulty}
          onChange={handleChange}
          className="w-full mt-1 px-4 py-3 rounded-xl border outline-none focus:scale-[1.02] transition"
          style={{
            borderColor: "#54434955",
            background: "rgba(255,255,255,0.75)",
          }}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      {/* Question Style */}
      <div className="mb-4">
        <label className="text-sm opacity-70">Question Style</label>
        <select
          name="questionStyle"
          value={form.questionStyle}
          onChange={handleChange}
          className="w-full mt-1 px-4 py-3 rounded-xl border outline-none"
          style={{
            borderColor: "#54434955",
            background: "rgba(255,255,255,0.75)",
          }}
        >
          <option value="technical">Technical</option>
          <option value="dsa">DSA</option>
          <option value="hr">HR</option>
          <option value="mixed">Mixed</option>
        </select>
      </div>

      {/* Topics */}
      <div className="mb-4">
        <label className="text-sm opacity-70">Topics</label>
        <input
          name="topics"
          placeholder="React, DSA, JS"
          value={form.topics}
          onChange={handleChange}
          className="w-full mt-1 px-4 py-3 rounded-xl border outline-none"
          style={{
            borderColor: "#54434955",
            background: "rgba(255,255,255,0.75)",
          }}
        />
      </div>

      {/* Question Count */}
      <div className="mb-6">
        <label className="text-sm opacity-70">Questions</label>
        <select
          name="count"
          value={form.count}
          onChange={handleChange}
          className="w-full mt-1 px-4 py-3 rounded-xl border outline-none"
          style={{
            borderColor: "#54434955",
            background: "rgba(255,255,255,0.75)",
          }}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={15}>15</option>
        </select>
      </div>

      {/* Submit */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={generateSession}
        className="w-full py-3 rounded-xl font-semibold shadow-lg"
        style={{
          background: "#544349",
          color: "#f3e7d9",
        }}
      >
        Generate Interview 🚀
      </motion.button>
    </motion.div>
  );
}
