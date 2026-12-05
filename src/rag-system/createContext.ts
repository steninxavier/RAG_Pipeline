import type { ScoredChunk } from "./types/typeIndex.ts";

export function createContext(releventChunks: ScoredChunk[]): string {
  const context = releventChunks
    .map((chunk) => {
      const { text, filePath, paragraphIndex } = chunk.payload;
      return `File: ${filePath}, Paragraph: ${paragraphIndex},content:${text}`;
    })
    .join("\n");
  return context;
}
