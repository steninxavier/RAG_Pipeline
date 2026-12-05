interface ChunkPayload {
  text: string;
  filePath: string;
  paragraphIndex: number;
}
export interface BM25Chunk {
  payload: ChunkPayload;
  tokens: string[];
}
export interface ScoredChunk {
  id: number;
  version: number;
  score: number;
  payload: ChunkPayload;
}
