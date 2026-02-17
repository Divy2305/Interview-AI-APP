export default function AnswerBox({ answer, setAnswer, locked }) {
  return (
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
  );
}
