import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

import Loader from "../loader";
import Navbar from "./navbar";

import QuestionCard from "./QuestionCard";
import CreateForm from "./CreateForm";
import SessionDetailsCard from "./SessionDetailsCard";
import LoadingScreen from "./LoadingScreen";

export default function InterviewPrep() {
  const { sessionID } = useParams();
  const navigate = useNavigate();

  const isNewSession = sessionID === "new";

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showEndConfirm, setShowEndConfirm] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const [form, setForm] = useState({
    role: "",
    difficulty: "medium",
    topics: "",
    count: 5,
    questionStyle: "technical",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const generateSession = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/session/create",
      form,
      { withCredentials: true }
    );
    navigate(`/interviewprep/${res.data.sessionId}`);
  };

  useEffect(() => {
    if (isNewSession) return;

    let interval;

    const fetchSession = async () => {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/session/${sessionID}`,
        { withCredentials: true }
      );
      setSession(res.data);
      setLoading(false);

      if (["ready", "failed"].includes(res.data.status))
        clearInterval(interval);
    };

    fetchSession();
    interval = setInterval(fetchSession, 2500);
    return () => clearInterval(interval);
  }, [sessionID, isNewSession]);


  const loadMoreQuestions = async () => {
    try {
      setLoadingMore(true);

      const res = await axios.post(
        "http://localhost:5000/api/session/load-more",
        { sessionId: sessionID },
        { withCredentials: true }
      );

      setSession(res.data);
    } catch (err) {
      console.error("Load more failed:", err);
    } finally {
      setLoadingMore(false);

    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center pt-24"
      style={{ background: "#f3e7d9", color: "#576238" }}
    >
      <Navbar onEndSession={() => setShowEndConfirm(true)} />

      {isNewSession ? (
        <CreateForm
          form={form}
          handleChange={handleChange}
          generateSession={generateSession}
        />
      ) : loading || !session ? (
        <LoadingScreen text="Preparing interview..." />
      ) : session.status !== "ready" ? (
        <div className="flex items-center gap-3">
          <LoadingScreen text="Generating..." />
          <Loader />
        </div>
      ) : (
        <div className="w-full max-w-4xl space-y-6">
          <SessionDetailsCard session={session} />

          {session.questions.map((q, i) => (
            <QuestionCard
              key={i}
              q={q}
              index={i}
              sessionID={sessionID}
            />
          ))}


          <div className="text-center pt-6">
            <motion.button
              onClick={loadMoreQuestions}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loadingMore}
              className="px-6 py-2 rounded-xl border shadow mb-4"
              style={{ borderColor: "#54434955", backgroundColor: "#544349", color: "white" }}
            >
              {loadingMore ? "Generating More Questions..." : "Load 5 More Questions"}
            </motion.button>
          </div>
        </div>


      )}


      <AnimatePresence>
        {showEndConfirm && (
          <motion.div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="mb-4">End this session?</h3>
              <div className="flex gap-3 justify-end">
                <button onClick={() => setShowEndConfirm(false)}>
                  Cancel
                </button>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="px-4 py-2 bg-[#544349] text-white rounded"
                >
                  End Session
                </button>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
