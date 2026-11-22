import type { RelevantChunk } from "./types/typeIndex.ts";

export function createContext(releventChunks: RelevantChunk[]) {
  const context = releventChunks
    .map((chunk) => {
      const { text, filePath, paragraphIndex } = chunk.payload;
      return `File: ${filePath}, Paragraph: ${paragraphIndex},content:${text}`;
    })
    .join("\n");
  return context;
}
