import { DIMENSIONS, EMBEDDING_MODEL, openai } from "./config.ts";

export async function getEmbedding(chunks: string[]) {
  const embeddings = await openai.embeddings.create({
    model: EMBEDDING_MODEL,
    input: chunks,
    dimensions: DIMENSIONS,
    encoding_format: "float",
  });
  return embeddings.data.map((item) => item.embedding);
}
