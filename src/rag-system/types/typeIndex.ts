export interface RelevantChunk {
  id: number;
  version: number;
  score: number;
  payload: Context;
}
interface Context {
  text: string;
  filePath: string;
  paragraphIndex: number;
}
export interface BM25Chunk {
  payload: Context;
  tokens: string[];
}
