import { chunkDocument } from "./chunkDocument.ts";
import { getEmbedding } from "./embedding.ts";
import { loadDocuments } from "./loadDocument.ts";
import { storeEmbeddings } from "./storeEmbedding.ts";

await main("./src/docs/prithivraj.txt");
await main("./src/docs/mohanlal.txt");
async function main(filepath: string) {
  const data = await loadDocuments(filepath);
  const chunks = chunkDocument(data);
  const embeddings = await getEmbedding(chunks);
  await storeEmbeddings(filepath, chunks, embeddings);
}
