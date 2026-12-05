import { chunkDocument } from "./chunkDocument.ts";
import { DOCUMENTS_PATHS } from "./config.ts";
import { loadDocuments } from "./loadDocument.ts";
import { tokenizeBM25 } from "./tokenizerBM25.ts";
import type { BM25Chunk } from "./types/typeIndex.ts";

export async function retrieveBM25(query: string) {
  const chunks: BM25Chunk[] = [];
  for (const filePath of DOCUMENTS_PATHS) {
    const paragraphs = chunkDocument(await loadDocuments(filePath));
    for (const [index, text] of paragraphs.entries()) {
      chunks.push({
        payload: { text, filePath, paragraphIndex: index + 1 },
        tokens: tokenizeBM25(text),
      });
    }
  }

  const queryTerms = tokenizeBM25(query);
  const N = chunks.length; // total number of chunks
  const termWeights = queryTerms.map((term) => {
    const df = chunks.filter(({ tokens }) => tokens.includes(term)).length;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    return { term, idf };
  });
  const totalNumberOfTokens = chunks.reduce(
    (sum, { tokens }) => sum + tokens.length,
    0,
  );
  const avgdl = totalNumberOfTokens / N;
  const k1 = 1.2;
  const b = 0.75;
  const scoredChunks = chunks.map(({ payload, tokens }) => {
    let score = 0;
    for (const { term, idf } of termWeights) {
      const tf = tokens.filter((t) => t === term).length;
      const d = tokens.length;
      const numerator = tf * (k1 + 1);
      const denominator = tf + k1 * (1 - b + b * (d / avgdl));
      score += idf * (numerator / denominator);
    }
    return { payload, score };
  });
  return scoredChunks.sort((a, b) => b.score - a.score).slice(0, 3);
}
// await retrieveBM25("October 1982");
