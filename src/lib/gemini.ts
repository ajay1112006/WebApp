import { GoogleGenerativeAI } from "@google/generative-ai";

const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenerativeAI(apiKey);
};

export const getGeminiModel = (modelName: string = "gemini-1.5-flash") => {
  const genAI = getGenAI();
  return genAI.getGenerativeModel({ model: modelName });
};

export const getEmbeddingModel = () => {
  const genAI = getGenAI();
  return genAI.getGenerativeModel({ model: "text-embedding-004" });
};

export async function generateEmbeddings(text: string) {
  const model = getEmbeddingModel();
  const result = await model.embedContent(text);
  return result.embedding.values;
}

