export default function QuestionHeader({ index, question }) {
  return (
    <div className="px-6 py-4 border-b" style={{ borderColor: "#54434922" }}>
      <h3 className="font-semibold text-lg text-[#544349]">
        Question {index + 1}
      </h3>
      <p className="text-sm mt-1 text-[#576238]">{question}</p>
    </div>
  );
}
