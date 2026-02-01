# QA Support Bot 🤖  
Retrieval-Augmented Generation (RAG) based Question Answering System

---

## 📌 Overview
QA Support Bot is a simple and clear implementation of a **Retrieval-Augmented Generation (RAG)** system.  
It answers user questions using information crawled from **real websites**, ensuring that responses are grounded in actual content instead of relying on the language model’s general knowledge.

If the required information is not found in the crawled data, the system safely responds with **“I don’t know based on the provided content.”**

---

## ✨ Features
- Crawl public websites using Playwright
- Clean and preprocess extracted text
- Chunk large text into smaller overlapping segments
- Generate embeddings using Google Gemini
- Store embeddings in an in-memory vector store
- Perform similarity search using cosine similarity
- Generate answers strictly from retrieved content
- Simple React frontend for user interaction
- Clear separation of frontend and backend logic

---

## 🧠 What is RAG?
**Retrieval-Augmented Generation (RAG)** combines:
1. **Retrieval** – finding relevant information from an external knowledge source  
2. **Generation** – using a language model to generate answers based only on the retrieved data  

This approach improves factual accuracy and prevents hallucinations.

---


---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- Playwright (website crawling)
- Google Gemini (embeddings & chat)
- LangChain

### Frontend
- React JS
- Fetch API

### Vector Store
- In-memory vector store  
  *(Can be extended to Pinecone or other vector databases)*

---

## 🔄 How It Works
1. User enters a website URL
2. Backend crawls and extracts visible text
3. Text is cleaned and split into chunks
4. Each chunk is converted into embeddings
5. Embeddings are stored in a vector store
6. User asks a question
7. Relevant chunks are retrieved using similarity search
8. The language model answers **only using retrieved context**

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- Google Gemini API Key

---

### Backend Setup
```bash
cd backend
npm install
node server.js

Create a .env file inside backend/:

GOOGLE_API_KEY=your_google_gemini_api_key


Backend runs on:

http://localhost:3000

### Frontend Setup
cd frontend
npm install
npm start


Frontend runs on:

http://localhost:3001

## 🧪 Example Usage

Enter a website URL (e.g. https://react.dev)

Click Crawl & Ingest

Ask questions such as:

“What is React?”

“Who maintains React?”

Ask an unrelated question to see:

I don't know based on the provided content.
