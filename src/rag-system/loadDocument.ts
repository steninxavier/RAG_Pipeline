import { readFile } from "node:fs/promises";

export async function loadDocuments(filePath: string): Promise<string> {
  return await readFile(filePath, "utf-8");
}
