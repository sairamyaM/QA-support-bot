import { splitText } from "./splitter.js";
import { documentEmbeddings, queryEmbeddings } from "./embeddings.js";

export const vectorDB = [];

function cosineSimilarity(a, b) {
  return a.reduce((sum, val, i) => sum + val * b[i], 0);
}

export async function ingestText(text, metadata) {
  const chunks = splitText(text);

  for (const chunk of chunks) {
    const embedding = await documentEmbeddings.embedQuery(chunk);

    vectorDB.push({
      embedding,
      text: chunk,
      metadata
    });
  }

  return { chunksStored: chunks.length };
}

export async function searchSimilar(query, topK = 4) {
  const queryEmbedding = await queryEmbeddings.embedQuery(query);

  return vectorDB
    .map(item => ({
      text: item.text,
      score: cosineSimilarity(queryEmbedding, item.embedding)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
