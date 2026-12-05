import { createContext } from "./createContext.ts";
import { getEmbedding } from "./embedding.ts";
import { generateResponse } from "./generateResponse.ts";
import { retrieveBM25 } from "./retrieveBM25.ts";
import { retrieveChunks } from "./retrieveChunks.ts";
import { rrf } from "./rrf.ts";
import type { ScoredChunk } from "./types/typeIndex.ts";
const query = "is prithivraj directed a movie of mohanlal?";
const [vectorChunks, bm25Chunks] = await Promise.all([
  getEmbedding([query]).then(([embedding]) => retrieveChunks(embedding)),
  retrieveBM25(query),
]);
const releventChunks: ScoredChunk[] = rrf([vectorChunks, bm25Chunks], 3);
const context = createContext(releventChunks);
const response = await generateResponse(query, context);
console.log(response.output_text);
