const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "has",
  "he",
  "in",
  "is",
  "it",
  "its",
  "of",
  "on",
  "that",
  "the",
  "to",
  "was",
  "were",
  "will",
  "with",
]);

/**
 * Tokenizes text for BM25 indexing and querying.
 * @param {string} text - Raw input text
 * @param {Object} options - Configuration options
 * @returns {string[]} Array of normalized tokens
 */
export function tokenizeBM25(
  text: string,
  { removeStopwords = true, minLength = 2 } = {},
) {
  if (!text) return [];

  // 1. Lowercase and normalize accents/diacritics (e.g., "café" -> "cafe")
  const normalized = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  // 2. Match Unicode letters and numbers (splits on spaces and punctuation)
  const rawTokens = normalized.match(/[\p{L}\p{N}]+/gu) || [];

  // 3. Filter out short tokens and stopwords
  return rawTokens.filter((token) => {
    if (token.length < minLength) return false;
    if (removeStopwords && STOPWORDS.has(token)) return false;
    return true;
  });
}
