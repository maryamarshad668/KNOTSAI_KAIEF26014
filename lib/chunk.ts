const SEPARATORS = ["\n\n", "\n", ". ", " ", ""];

function splitOnSeparator(text: string, separator: string): string[] {
  return separator ? text.split(separator) : text.split("");
}

function mergeSplits(splits: string[], separator: string, chunkSize: number, chunkOverlap: number): string[] {
  const chunks: string[] = [];
  let currentChunk: string[] = [];
  let currentLength = 0;

  for (const split of splits) {
    const splitLength = split.length;
    if (currentLength + splitLength + (currentChunk.length > 0 ? separator.length : 0) > chunkSize && currentChunk.length > 0) {
      const chunk = currentChunk.join(separator);
      if (chunk.trim().length > 0) chunks.push(chunk);

      while (
        currentLength > chunkOverlap ||
        (currentLength + splitLength > chunkSize && currentLength > 0)
      ) {
        const removed = currentChunk.shift();
        currentLength -= (removed?.length || 0) + separator.length;
      }
    }
    currentChunk.push(split);
    currentLength += splitLength + (currentChunk.length > 1 ? separator.length : 0);
  }

  const lastChunk = currentChunk.join(separator);
  if (lastChunk.trim().length > 0) chunks.push(lastChunk);

  return chunks;
}

function recursiveSplit(text: string, separators: string[], chunkSize: number, chunkOverlap: number): string[] {
  let nextSeparators: string[] = [];

  for (let i = 0; i < separators.length; i++) {
    if (separators[i] === "" || text.includes(separators[i])) {
      nextSeparators = separators.slice(i);
      break;
    }
  }

  const currentSeparator = nextSeparators[0] ?? "";
  const splits = splitOnSeparator(text, currentSeparator).filter((s) => s.length > 0);

  const goodSplits: string[] = [];
  const finalChunks: string[] = [];

  for (const split of splits) {
    if (split.length < chunkSize) {
      goodSplits.push(split);
    } else {
      if (goodSplits.length > 0) {
        finalChunks.push(...mergeSplits(goodSplits, currentSeparator, chunkSize, chunkOverlap));
        goodSplits.length = 0;
      }
      const remainingSeparators = nextSeparators.slice(1);
      if (remainingSeparators.length > 0) {
        finalChunks.push(...recursiveSplit(split, remainingSeparators, chunkSize, chunkOverlap));
      } else {
        finalChunks.push(split);
      }
    }
  }

  if (goodSplits.length > 0) {
    finalChunks.push(...mergeSplits(goodSplits, currentSeparator, chunkSize, chunkOverlap));
  }

  return finalChunks;
}

export async function chunkText(text: string, chunkSize = 512, chunkOverlap = 100): Promise<string[]> {
  const cleaned = text.replace(/\r\n/g, "\n").trim();
  if (cleaned.length === 0) return [];
  return recursiveSplit(cleaned, SEPARATORS, chunkSize, chunkOverlap);
}
