import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export const chatModel = genAI.getGenerativeModel({ model: "gemini-3.6-flash" });
const embeddingModel = genAI.getGenerativeModel({ model: "gemini-embedding-001" });

export async function embedText(text: string): Promise<number[]> {
  const result = await embeddingModel.embedContent({
    content: { role: "user", parts: [{ text }] },
    outputDimensionality: 1536
  } as any);
  return result.embedding.values;
}

export async function embedBatch(texts: string[]): Promise<number[][]> {
  const results: number[][] = [];
  for (const text of texts) {
    const embedding = await embedText(text);
    results.push(embedding);
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  return results;
}
