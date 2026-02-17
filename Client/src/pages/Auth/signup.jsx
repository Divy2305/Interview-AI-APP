import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FiUpload } from "react-icons/fi";
import axios from "axios";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { isValidEmail, isValidPassword } from "./AuthFunctions";
import { useNavigate } from "react-router-dom";


export default function Signup() {

  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const match = pass === confirm || confirm === "";

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name.trim()) return setError("Name is required");
    if (!isValidEmail(email)) return setError("Invalid email");
    if (!isValidPassword(pass)) return setError("Password must be at least 6 chars");
    if (pass !== confirm) return setError("Passwords do not match");

    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name,
          email,
          password: pass,
        }
      );

      // clear form
      setName("");
      setEmail("");
      setPass("");
      setConfirm("");

      // redirect ONLY when signup success
      navigate("/login");

    } catch (err) {
      console.error("SIGNUP ERROR 👉", err.response?.data || err.message);
      setError(err.response?.data?.message);
    }
    finally {
      setLoading(false);
    }
  };


  return (
    <motion.div
      initial={{ opacity: 0, y: 0, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center overflow-hidden scrollbar-hide"
      style={{ background: "#f3e7d9", color: "#576238" }}
    >
      <motion.form
        onSubmit={handleSignup}
        className="w-[400px] p-8 rounded-3xl shadow-xl border"
        style={{
          background: "rgba(255,255,255,0.5)",
          borderColor: "#54434933",
        }}
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h2>




        {/* NAME */}
        <label className="text-sm">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          className="input"
        />

        {/* EMAIL */}
        <label className="text-sm mt-4 block">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          className="input"
        />

        {/* PASSWORD */}
        <label className="text-sm mt-4 block">Password</label>
        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={pass}
            onChange={(e) => {
              setPass(e.target.value);
              setError("");
            }}
            className="input pr-10"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="eye"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {/* CONFIRM PASSWORD */}
        <label className="text-sm mt-4 block">Confirm Password</label>
        <div className="relative">
          <input
            type={show2 ? "text" : "password"}
            value={confirm}
            onChange={(e) => {
              setConfirm(e.target.value);
              setError("");
            }}
            className="input pr-10"
          />
          <button
            type="button"
            onClick={() => setShow2(!show2)}
            className="eye"
          >
            {show2 ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {!match && (
          <p className="text-red-500 text-xs mt-1">
            Passwords do not match
          </p>
        )}

        {error && (
          <p className="text-red-500 text-sm mt-3">{error}</p>
        )}

        <motion.button
          disabled={loading}
          className="w-full mt-5 py-3 rounded-xl font-semibold"
          style={{ background: "#544349", color: "#f3e7d9" }}
        >
          {loading ? "Creating..." : "Create Account"}
        </motion.button>


        <p className="text-center text-sm mt-5">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold hover:underline"
            style={{ color: "#544349" }}
          >
            Login
          </Link>
        </p>
      </motion.form>

      <style>{`
        .input {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #54434955;
          background: rgba(255,255,255,0.75);
          outline: none;
          margin-top: 4px;
        }
        .eye {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
        }
      `}</style>
    </motion.div>
  );
}
