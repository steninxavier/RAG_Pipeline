import { QdrantClient } from "@qdrant/js-client-rest";
import { randomUUID } from "node:crypto";
import "dotenv/config";
import { DIMENSIONS, SIMILARITY_DISTANCE } from "./config.ts";
const client = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});
const { exists } = await client.collectionExists("film_star");
if (!exists) {
  await client.createCollection("film_star", {
    vectors: { size: DIMENSIONS, distance: SIMILARITY_DISTANCE },
  });
}

export async function storeEmbeddings(
  filePath: string,
  chunks: string[],
  embeddings: number[][],
): Promise<void> {
  const points = chunks.map((chunk, index) => ({
    id: randomUUID(),
    vector: embeddings[index],
    payload: { text: chunk, filePath: filePath, paragraphIndex: randomUUID() },
  }));
  await client.upsert("film_star", { points });
}
