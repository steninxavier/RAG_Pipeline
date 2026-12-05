import { chunkDocument } from "./chunkDocument.ts";
import { DOCUMENTS_PATHS } from "./config.ts";
import { getEmbedding } from "./embedding.ts";
import { loadDocuments } from "./loadDocument.ts";
import { storeEmbeddings } from "./storeEmbedding.ts";

for (const filePath of DOCUMENTS_PATHS) {
  await main(filePath);
}
async function main(filepath: string) {
  const data = await loadDocuments(filepath);
  const chunks = chunkDocument(data);
  const embeddings = await getEmbedding(chunks);
  await storeEmbeddings(filepath, chunks, embeddings);
}
