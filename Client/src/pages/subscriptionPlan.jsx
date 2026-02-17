import { motion } from "framer-motion";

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

export default function SubscriptionPlans() {
  return (
    <div
      className="py-20 px-6 text-center"
      style={{ background: "#f3e7d9", color: "#576238" }}
    >
      <h2 className="text-4xl font-bold mb-4">Choose Your Plan</h2>
      <p className="opacity-70 mb-12">
        Upgrade anytime and unlock the full power of AI Interview Prep
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="relative p-8 rounded-3xl shadow-lg border backdrop-blur-xl"
            style={{
              background: "rgba(255,255,255,0.55)",
              borderColor: "#54434933",
            }}
          >
            {/* Popular Tag */}
            {plan.popular && (
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs rounded-full shadow"
                style={{
                  background: "#544349",
                  color: "#f3e7d9",
                }}
              >
                Most Popular
              </div>
            )}

            <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
            <p className="opacity-70 mb-4">{plan.desc}</p>

            <div className="text-4xl font-bold mb-6">
              {plan.price}
              <span className="text-sm opacity-70"> /month</span>
            </div>

            <ul className="space-y-2 text-sm mb-6">
              {plan.features.map((f, idx) => (
                <li key={idx}>✔ {f}</li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 rounded-xl font-semibold shadow"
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
  );
}
