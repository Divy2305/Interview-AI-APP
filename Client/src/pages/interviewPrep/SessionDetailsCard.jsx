export default function SessionDetailsCard({ session }) {
  return (
    <div
      className="rounded-2xl border shadow-lg backdrop-blur-xl p-5"
      style={{
        background: "rgba(255,255,255,0.55)",
        borderColor: "#54434933",
      }}
    >
      <h2 className="font-semibold mb-3">Session Details</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div>
          <p className="opacity-70">Role</p>
          <p className="font-semibold">{session.role}</p>
        </div>

        <div>
          <p className="opacity-70">Difficulty</p>
          <p className="font-semibold">{session.difficulty}</p>
        </div>

        <div>
          <p className="opacity-70">Style</p>
          <p className="font-semibold">{session.questionStyle}</p>
        </div>

        <div>
          <p className="opacity-70">Topics</p>
          <p className="font-semibold">{session.topics}</p>
        </div>
      </div>
    </div>
  );
}
