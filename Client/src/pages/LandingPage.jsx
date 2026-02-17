import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: "₹0",
    desc: "Perfect to get started",
    features: [
      "5 AI mock interviews / month",
      "Basic feedback",
      "Limited question bank",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "₹299",
    desc: "Best for serious preparation",
    features: [
      "Unlimited AI interviews",
      "Detailed AI feedback",
      "Full question bank",
      "Performance analytics",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "₹699",
    desc: "For top performers",
    features: [
      "Everything in Pro",
      "AI voice interview",
      "Resume + ATS analysis",
      "Company-specific prep",
      "1-on-1 AI coaching",
    ],
    popular: false,
  },
];

export default function LandingPage() {
  const words = ["Dream Job", "Top Companies", "Tech Interviews", "Success"];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [char, setChar] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => {
      if (char < words[index].length) {
        setText((p) => p + words[index][char]);
        setChar(char + 1);
      } else {
        setTimeout(() => {
          setText("");
          setChar(0);
          setIndex((index + 1) % words.length);
        }, 1400);
      }
    }, 80);
    return () => clearTimeout(t);
  }, [char, index]);

  const handleGetStarted = () => {
    navigate("/signup");
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(204,213,174,0.25), transparent 40%), radial-gradient(circle at 80% 80%, rgba(204,213,174,0.25), transparent 40%)",
      }}
    >
      {/* Floating Blobs */}
      <motion.div
        animate={{ x: [0, 30, -30, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-[-150px] left-[-150px] w-[420px] h-[420px] bg-[#ccd5ae] blur-[140px] rounded-full"
      />
      <motion.div
        animate={{ x: [0, -30, 30, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-[150px] left-[-300px] w-[520px] h-[420px] bg-[#ccd5ae] blur-[140px] rounded-full z-[-10]"
      />

      <motion.div
        animate={{ x: [0, -40, 40, 0], y: [0, 30, -30, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute bottom-[-150px] right-[-150px] w-[420px] h-[420px] bg-[#ccd5ae] blur-[140px] rounded-full"
      />

      {/* Navbar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 w-[100%] h-20 backdrop-blur-2xl  rounded-2xl z-50 "
        style={{
          background: "#f3e7d900",
          color: "#576238",
        }}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div />
          <h1 className="text-3xl font-bold">AI Interview Prep</h1>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/login")}
              className="px-5 py-2 rounded-xl hover:scale-105"
              style={{ background: "#544349", color: "#f3e7d9" }}
            >
              Login
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="px-5 py-2 rounded-xl hover:scale-105"
              style={{ background: "#544349", color: "#f3e7d9" }}
            >
              Sign Up
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center min-h-screen px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold"
        >
          Master Interviews with <br />
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #576238, #6b705c, #576238)",
            }}
          >
            AI Intelligence
          </span>
        </motion.h1>

        <p className="mt-6 text-lg opacity-80">
          Prepare for <span className="font-semibold">{text}</span>
          <span className="animate-pulse">|</span>
        </p>

        {/* CTA */}
        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0 0 30px rgba(87,98,56,0.25)",
          }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 px-10 py-4 rounded-2xl text-lg font-semibold shadow-xl"
          onClick={handleGetStarted}
          style={{
            background: "#f3e7d9",
            color: "#544349",
            border: "2px solid #544349",
          }}
        >
          Get Started →
        </motion.button>
      </section>

      {/* Pricing */}
      <div className="py-20 px-6 text-center ">
        <h2 className="text-4xl font-bold mb-10" style={{ color: "#576238" }}>
          Choose Your Plan
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 140 }}
              className="relative p-8 rounded-3xl border shadow-lg"
              style={{
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.65), rgba(255,255,255,0.35))",
                borderColor: "#54434933",
              }}
            >
              {plan.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs rounded-full"
                  style={{ background: "#544349", color: "#f3e7d9" }}
                >
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-semibold">{plan.name}</h3>
              <p className="opacity-70">{plan.desc}</p>

              <div className="text-4xl font-bold my-6">
                {plan.price}
                <span className="text-sm opacity-70"> /month</span>
              </div>

              <ul className="space-y-2 text-sm mb-6">
                {plan.features.map((f, idx) => (
                  <li key={idx}>✔ {f}</li>
                ))}
              </ul>

              <motion.button
                whileHover={{
                  scale: 1.06,
                  boxShadow: "0 0 18px rgba(84,67,73,0.25)",
                }}
                className="w-full py-3 rounded-xl font-semibold"
                style={{
                  background: plan.popular ? "#544349" : "transparent",
                  color: plan.popular ? "#f3e7d9" : "#544349",
                  border: "1px solid #54434955",
                }}
              >
                {plan.popular ? "Get Started" : "Choose Plan"}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
