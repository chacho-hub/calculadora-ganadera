const express = require("express");
const cors = require("cors");

const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = "TU_API_KEY";

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: userMessage
      })
    });

    const data = await response.json();

    console.log("RESPUESTA COMPLETA:", data); // 👈 CLAVE

    if (!response.ok) {
      return res.json({ reply: "Error de API: " + JSON.stringify(data) });
    }

    res.json({
      reply: data.output?.[0]?.content?.[0]?.text || "Sin respuesta de la IA"
    });

  } catch (error) {
    console.log("ERROR:", error);
    res.json({ reply: "Error conectando con la IA" });
  }
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});