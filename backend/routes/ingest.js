import express from "express";
import crypto from "crypto";
import { ingestText } from "../lib/vectorStore.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { url, title, text, length } = req.body;

    if (!url || !text) {
      return res.status(400).json({ error: "URL and text required" });
    }

    const docId = crypto.randomUUID();

    const metadata = {
      url,
      title,
      length,
      documentId: docId
    };

    const result = await ingestText(text, metadata);

    res.json({
      docId,
      ...result
    });

  } catch (err) {
    console.error("Ingest error:", err);
    res.status(500).json({ error: "Failed to ingest text" });
  }
});

export default router;
