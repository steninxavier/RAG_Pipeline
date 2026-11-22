import { LLM_INSTRUCTIONS, LLM_MODEL, openai } from "./config.ts";

export async function generateResponse(query: string, context: string) {
  const response = await openai.responses.create({
    model: LLM_MODEL,
    instructions: LLM_INSTRUCTIONS,
    input: `question:${query},context:${context}`,
  });
  return response;
}
