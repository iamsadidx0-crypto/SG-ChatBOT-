import express from "express";
import dotenv from "dotenv";
import fetch from "node-fetch";
import cors from "cors";

dotenv.config();

const app = express();

// ✅ FIX 1: CORS
app.use(cors({ origin: "*" }));

app.use(express.json());

// 🔑 API KEY
const API_KEY = process.env.OPENROUTER_KEY;

// 🔥 FIX 2: Stable model
const MODEL = "openai/gpt-4o-mini";

// 🔥 ROOT ROUTE (fix Cannot GET /)
app.get("/", (req, res) => {
  res.send("SG ChatBOT running ✅");
});

// 🔥 CHAT ROUTE
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.json({ reply: "Please send a message" });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "user", content: userMessage }
        ]
      })
    });

    const data = await response.json();

    console.log("API DATA:", data);

    // ✅ SAFE reply
    const reply =
      data?.choices?.[0]?.message?.content ||
      data?.error?.message ||
      "No response from AI";

    res.json({ reply });

  } catch (err) {
    console.error("ERROR:", err);

    res.json({
      reply: "Server error, try again"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 SG ChatBOT running on port ${PORT}`);
});
