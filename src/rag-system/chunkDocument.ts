export function chunkDocument(text: string) {
  const data = text
    .trim()
    .split("\r\n\r\n")
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.length > 0);
  return data;
}
