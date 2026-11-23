import { createContext } from "./createContext.ts";
import { getEmbedding } from "./embedding.ts";
import { generateResponse } from "./generateResponse.ts";
import { retrieveChunks } from "./retrieveChunks.ts";
const query = "who are mohanlal and prithivraj?"
const [embedding] = await getEmbedding([query]);

const releventChunks = await retrieveChunks(embedding);
const context = createContext(releventChunks);

const response = await generateResponse(query, context);
console.log(response.output_text);
