import OpenAI from "openai";
import "dotenv/config";
export const openai = new OpenAI({
  apiKey: process.env.OPEN_AI_API_KEY,
});
export const DOCUMENTS_PATHS = [
  "./src/docs/prithivraj.txt",
  "./src/docs/mohanlal.txt",
];

export const EMBEDDING_MODEL = "text-embedding-3-small";
export const DIMENSIONS = 1536;
export const SIMILARITY_DISTANCE = "Cosine";
export const LLM_MODEL = "gpt-6-luna";
export const LLM_INSTRUCTIONS = `You are a helpful assistant that provides information based on the provided context. Use the context to answer the query accurately. If the context does not contain relevant information, respond with "I don't know." and do not make up any information. Provide concise and clear answers.dont give resource information if it doesn;t exist, otherwise please give the resource as well. like where the information comes from with paragraph index and file name.`;
