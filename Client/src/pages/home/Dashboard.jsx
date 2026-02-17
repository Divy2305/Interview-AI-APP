import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [showLogout, setShowLogout] = useState(false);

  const [deleteId, setDeleteId] = useState(null); // 🔴 session to delete
  const [loading, setLoading] = useState(true);

  /* 🔹 Load user + sessions */
  useEffect(() => {
    const load = async () => {
      try {
        const userRes = await axios.get(
          "http://localhost:5000/api/auth/me",
          { withCredentials: true }
        );
        setUserName(userRes.data.name);

        const sessionRes = await axios.get(
          "http://localhost:5000/api/session/history",
          { withCredentials: true }
        );
        setSessions(sessionRes.data || []);
      } catch {
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  /* 🔹 Delete session */
  const confirmDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/session/delete/${deleteId}`,
        { withCredentials: true }
      );

      // remove from UI instantly ⚡
      setSessions((prev) =>
        prev.filter((s) => s.sessionId !== deleteId)
      );

      setDeleteId(null);
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  /* 🔹 Logout */
  const confirmLogout = async () => {
    await axios.post(
      "http://localhost:5000/api/auth/logout",
      {},
      { withCredentials: true }
    );
    navigate("/");
  };

  const startSession = () => navigate("/interviewprep/new");

  if (loading) return <div className="p-10">Loading...</div>;

  return (
    <div className="min-h-screen" style={{ background: "#f3e7d9", color: "#576238" }}>

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-4 backdrop-blur-xl border border-[#54434933] m-5 rounded-2xl shadow fixed w-[calc(100%-40px)] z-10">
        <h1 className="text-2xl font-bold">AI Interview Prep</h1>

        <div className="flex items-center gap-5">
          👤 {userName}
          <button
            onClick={() => setShowLogout(true)}
            className="px-4 py-2 rounded-lg shadow"
            style={{ background: "#544349", color: "#f3e7d9" }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="pt-28 p-10 text-center">
        <h2 className="text-3xl font-bold mb-3">Welcome, {userName}</h2>

        <button
          onClick={startSession}
          className="px-8 py-4 rounded-2xl shadow-xl"
          style={{ background: "#544349", color: "#f3e7d9" }}
        >
          Start New Session 🚀
        </button>
      </div>

      {/* SESSION LIST */}
      <div className="px-10 pb-12">
        <h3 className="text-xl font-semibold mb-6">Your Sessions</h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((s) => (
            <motion.div
              key={s.sessionId}
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-2xl shadow border backdrop-blur"
              style={{
                background: "rgba(255,255,255,0.65)",
                borderColor: "#54434933",
              }}
            >
              <h4 className="font-semibold text-lg">{s.role}</h4>

              <p className="text-sm opacity-70">
                Difficulty: {s.difficulty}
              </p>

              <p className="text-sm opacity-70">
                Topics: {s.topics?.join(", ")}
              </p>

              <p className="text-sm opacity-70">
                Status: {s.status}
              </p>

              <div className="flex gap-2 mt-4">

                {/* Resume */}
                <button
                  onClick={() =>
                    navigate(`/interviewprep/${s.sessionId}`)
                  }
                  className="flex-1 py-2 rounded-lg border"
                  style={{ borderColor: "#54434955" }}
                >
                  Resume
                </button>

                {/* Delete */}
                <button
                  onClick={() => setDeleteId(s.sessionId)}
                  className="flex-1 py-2 rounded-lg border text-red-600 border-red-300 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* DELETE MODAL */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              className="p-6 rounded-2xl shadow-xl bg-white"
            >
              <h3 className="font-semibold mb-2">Delete Session?</h3>
              <p className="text-sm opacity-70 mb-5">
                This cannot be undone.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setDeleteId(null)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 rounded-lg bg-red-600 text-white"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOGOUT MODAL */}
      <AnimatePresence>
        {showLogout && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <div className="p-6 rounded-2xl bg-white shadow-xl">
              <h3 className="mb-4">Confirm Logout?</h3>

              <div className="flex gap-3 justify-end">
                <button onClick={() => setShowLogout(false)}>Cancel</button>
                <button
                  onClick={confirmLogout}
                  className="px-4 py-2 bg-[#544349] text-white rounded"
                >
                  Logout
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
