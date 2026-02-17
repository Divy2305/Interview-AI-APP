import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

/* Safely extract JSON from AI text */
function extractJSON(text) {
  if (!text) throw new Error("Empty AI response");

  text = text.replace(/```[\s\S]*?```/g, "").trim();

  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");

  if (start === -1 || end === -1) {
    console.log("RAW AI:", text);
    throw new Error("No JSON array found");
  }

  const jsonString = text.slice(start, end + 1);

  try {
    return JSON.parse(jsonString);
  } catch (e) {
    console.log("FAILED JSON STRING:", jsonString);
    throw new Error("JSON parse failed");
  }
}

export const generateQuestions = async ({
  role,
  difficulty,
  topics,
  questionStyle,
  count,
}) => {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("Missing OPENROUTER_API_KEY in .env");
  }

  const topicList = Array.isArray(topics)
    ? topics
    : topics.split(",").map(t => t.trim());

  const prompt = `
You are an expert technical interviewer.

Generate ${count || 5} interview questions for a ${role} role.

Difficulty: ${difficulty}
Topics: ${topicList.join(", ")}
Style: ${questionStyle}

CRITICAL RULES:
- Output MUST be valid JSON array
- NO markdown
- NO explanation
- NO extra text
- modelAnswer must be plain string

Return JSON ONLY:

[
  {
    "question": "Clear interview question",
    "modelAnswer": "Ideal answer",

    "coreConcepts": ["main concept", "key idea"],
    "optionalConcepts": ["bonus idea"],
    "evaluationNote": "What interviewer expects"
  }
]
`;

  const response = await axios.post(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      model: "openai/gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  const text = response.data?.choices?.[0]?.message?.content || "";
  const parsed = extractJSON(text);

  return parsed.map(q => ({
    question: q.question || "",
    modelAnswer: q.modelAnswer || "",
    coreConcepts: Array.isArray(q.coreConcepts) ? q.coreConcepts : [],
    optionalConcepts: Array.isArray(q.optionalConcepts) ? q.optionalConcepts : [],
    evaluationNote: q.evaluationNote || "",
    userAnswer: "",
    score: null,
    feedback: "",
  }));
};

/* ================= ANSWER EVALUATION ================= */


export async function checkAnswerWithLLM({ question, modelAnswer, userAnswer }) {
  try {
    const prompt = `
You are a technical interviewer.

Evaluate the candidate's answer. 
be liberal with strengths, but be honest about missing points.
Rate 0-5 (5 is perfect).

Question:
${question}

Ideal Answer:
${modelAnswer}

Candidate Answer:
${userAnswer}

Return ONLY JSON:

{
  "rating": 0-5,
  "strengths": ["what was correct"],
  "missing": ["what was missing"],
  "tip": "short improvement tip"
}
`;

    const res = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const text = res.data?.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(text);

    return {
      rating: Math.max(0, Math.min(5, parsed.rating || 0)),
      strengths: parsed.strengths || [],
      missing: parsed.missing || [],
      tip: parsed.tip || "",
    };
  } catch (err) {
    return {
      rating: 0,
      strengths: [],
      missing: [],
      tip: "Evaluation pending (LLM error)",
    };
  }
}
