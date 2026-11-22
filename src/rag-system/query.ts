import { createContext } from "./createContext.ts";
import { getEmbedding } from "./embedding.ts";
import { generateResponse } from "./generateResponse.ts";
import { retrieveChunks } from "./retrieveChunks.ts";
const query =
  "i am getting two results when i search who is mohanlal and prithivraj?. but when  i search i am getting only one result when i search who is prithivraj and mohanlal?";

const [embedding] = await getEmbedding([query]);

const releventChunks = await retrieveChunks(embedding);
const context = createContext(releventChunks);

const response = await generateResponse(query, context);
console.log(response.output_text);
