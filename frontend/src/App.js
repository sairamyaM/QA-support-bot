import { useState } from "react";
import "./App.css";

const BACKEND_URL = "http://localhost:3000";

function App() {
  const [url, setUrl] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function crawlAndIngest() {
    try {
      setLoading(true);
      setStatus("Crawling website...");

      const crawlRes = await fetch(`${BACKEND_URL}/crawl`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const crawlData = await crawlRes.json();

      setStatus("Ingesting content...");

      const ingestRes = await fetch(`${BACKEND_URL}/ingest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(crawlData),
      });

      await ingestRes.json();
      setStatus("Website indexed successfully ✅");

    } catch (err) {
      console.error(err);
      setStatus("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  }

  async function askQuestion() {
    try {
      setLoading(true);
      setAnswer("");

      const res = await fetch(`${BACKEND_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();
      setAnswer(data.answer);

    } catch (err) {
      console.error(err);
      setAnswer("Failed to get answer");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="App">
      <h1>RAG Q&A Support Bot</h1>

      <div className="box">
        <h3>1. Crawl & Ingest Website</h3>
        <input
          type="text"
          placeholder="Enter website URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button onClick={crawlAndIngest} disabled={loading || !url}>
          Crawl & Ingest
        </button>
        <p>{status}</p>
      </div>

      <div className="box">
        <h3>2. Ask a Question</h3>
        <input
          type="text"
          placeholder="Ask a question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button onClick={askQuestion} disabled={loading || !question}>
          Ask
        </button>

        <p><strong>Answer:</strong></p>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default App;
