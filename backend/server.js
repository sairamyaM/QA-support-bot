import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import crawlRoute from "./routes/crawl.js";
import ingestRoute from "./routes/ingest.js";
import chatRoute from "./routes/chat.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/crawl", crawlRoute);
app.use("/ingest", ingestRoute);
app.use("/chat", chatRoute);

app.get("/", (req, res) => {
  res.send("RAG backend is running");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
