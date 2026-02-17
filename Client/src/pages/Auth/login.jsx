import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { isValidEmail, isValidPassword } from "./AuthFunctions";

export default function Login({ }) {
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setError("Enter valid email");
      return;
    }

    if (!isValidPassword(password)) {
      setError("Password must be 6+ chars");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      navigate("/dashboard");

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#f3e7d9", color: "#576238" }}
    >
      {/* Floating glow blobs */}
      <motion.div
        animate={{ x: [0, 40, -40, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-[-150px] left-[-150px] w-[380px] h-[380px] bg-[#54434933] blur-[120px] rounded-full"
      />
      <motion.div
        animate={{ x: [0, -40, 40, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity }}
        className="absolute bottom-[-150px] right-[-150px] w-[380px] h-[380px] bg-[#57623822] blur-[120px] rounded-full"
      />

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-[380px] p-8 rounded-3xl shadow-xl backdrop-blur-xl border"
        style={{
          background: "rgba(255,255,255,0.45)",
          borderColor: "#54434933",
        }}
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Welcome Back
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="peer w-full px-4 py-3 rounded-xl border outline-none bg-white/70"
            />

          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="peer w-full px-4 py-3 rounded-xl border outline-none bg-white/70 pr-10"
            />


            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-3 opacity-70 hover:opacity-100"
            >
              {show ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="text-red-500 text-sm text-center">{error}</div>
          )}

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(84,67,73,0.25)" }}
            whileTap={{ scale: 0.96 }}
            className="w-full py-3 rounded-xl font-semibold"
            style={{
              background: "#544349",
              color: "#f3e7d9",
            }}
          >
            Login
          </motion.button>
        </form>

        <p className="text-center text-sm mt-5">
          Don’t have an account?{" "}
          <Link to="/signup" className="font-semibold underline">
            Create one
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
