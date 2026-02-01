import express from "express";
import { searchSimilar } from "../lib/vectorStore.js";
import dotenv from "dotenv";
dotenv.config();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const router = express.Router();

const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
  model: "gemini-2.5-flash-lite",
  temperature: 0.2,
});

router.post("/", async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question required" });
    }

    const results = await searchSimilar(question);

    if (results.length === 0) {
      return res.json({
        answer: "I don't know based on the provided content."
      });
    }

    const context = results.map(r => r.text).join("\n\n");

    const prompt = `
Answer the question ONLY using the context below.
If the answer is not present, say "I don't know".

Context:
${context}

Question:
${question}
`;

    const response = await model.invoke(prompt);

    res.json({ answer: response.content });

  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ error: "Failed to answer question" });
  }
});

export default router;
