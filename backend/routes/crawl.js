import express from "express";
import { chromium } from "playwright";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto(url, { waitUntil: "networkidle" });

    const text = await page.evaluate(() => document.body.innerText);
    const title = await page.title();

    await browser.close();

    const cleanedText = text
      .replace(/\s+/g, " ")
      .replace(/\n+/g, " ")
      .trim();

    res.json({
      url,
      title,
      text: cleanedText,
      length: cleanedText.length
    });

  } catch (err) {
    console.error("Crawl error:", err);
    res.status(500).json({ error: "Failed to crawl website" });
  }
});

export default router;
