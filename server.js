import express from "express";
import dotenv from "dotenv";
import fetch from "node-fetch";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

const API_KEY = process.env.OPENROUTER_KEY;
const MODEL = "openai/gpt-4o-mini";

// ROOT
app.get("/", (req, res) => {
  res.send("SG ChatBOT running ✅");
});

// 🧠 CHAT WITH MEMORY
app.post("/chat", async (req, res) => {
  try {
    const messages = req.body.messages;

    if (!messages) {
      return res.json({ reply: "No messages provided" });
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
          {
            role: "system",
            content: "You are SG ChatBOT, remember previous conversation and reply smartly."
          },
          ...messages // 🧠 FULL MEMORY
        ]
      })
    });

    const data = await response.json();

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
