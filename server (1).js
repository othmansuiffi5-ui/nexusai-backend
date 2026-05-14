const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ──
app.use(cors({
  origin: "*", // Remplacez par votre domaine en production ex: "https://monsite.com"
  methods: ["POST", "GET"],
}));
app.use(express.json({ limit: "20mb" })); // 20mb pour les images en base64

// ── Route principale : proxy vers l'API Anthropic ──
app.post("/api/chat", async (req, res) => {
  const { messages, system } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Le champ 'messages' est requis." });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: "Clé API Anthropic manquante dans .env" });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: system || "Tu es NexusAI, un assistant IA professionnel et bienveillant. Tu réponds en français sauf si l'utilisateur écrit dans une autre langue. Tu analyses les images avec précision.",
        messages,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || "Erreur Anthropic" });
    }

    res.json(data);
  } catch (err) {
    console.error("Erreur serveur :", err.message);
    res.status(500).json({ error: "Erreur interne du serveur." });
  }
});

// ── Route de santé ──
app.get("/", (req, res) => {
  res.json({ status: "NexusAI API en ligne ✦", version: "1.0.0" });
});

app.listen(PORT, () => {
  console.log(`✦ NexusAI API démarrée sur http://localhost:${PORT}`);
});
