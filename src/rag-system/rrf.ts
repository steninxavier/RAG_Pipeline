import type { ScoredChunk } from "./types/typeIndex.ts";

export function rrf(resultsList: ScoredChunk[][], k = 3): ScoredChunk[] {
  const c = 60; // constant value for RRF
  const fusedResults = new Map();
  for (const results of resultsList) {
    let rank = 0;
    for (const { payload } of results) {
      const key = `${payload.filePath}#${payload.paragraphIndex}`;
      rank++;
      if (!fusedResults.has(key)) fusedResults.set(key, { payload, score: 0 });
      //   console.log(`key: ${key}, rank: ${rank}, score: ${1 / (c + rank)}`);
      fusedResults.get(key).score += 1 / (c + rank);
    }
  }

  return [...fusedResults.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}
