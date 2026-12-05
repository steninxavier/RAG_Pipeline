import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
const client = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});

export async function retrieveChunks(embedding: number[]): Promise<any> {
  const results = await client.query("film_star", {
    query: embedding,
    with_payload: true,
    limit: 3,
  });
  return results.points;
}
