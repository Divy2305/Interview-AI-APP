import { useState } from "react";
import { motion } from "framer-motion";



const Navbar = ({ onEndSession }) => {
  return (
    <>
      <div className="fixed top-0 left-0 w-full backdrop-blur-xl border-b z-50"
        style={{ background: "transparent", borderColor: "#54434933", color: "#576238" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Interview AI Prep</h1>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-lg shadow"
            style={{ background: "#544349", color: "#f3e7d9" }}
            onClick={onEndSession}
          >
            End Session
          </motion.button>
        </div>
      </div>
    </>
  );
};

export default Navbar;