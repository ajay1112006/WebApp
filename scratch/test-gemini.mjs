import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

console.log("API Key present:", !!process.env.GEMINI_API_KEY);
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function testEmbedding() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
    const result = await model.embedContent("Hello world");
    console.log("gemini-embedding-001 SUCCESS", result.embedding.values.length);
  } catch (e) {
    console.error("gemini-embedding-001 FAILED:", e.message);
  }

  try {
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent("Hello world");
    console.log("text-embedding-004 SUCCESS", result.embedding.values.length);
  } catch (e) {
    console.error("text-embedding-004 FAILED:", e.message);
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent("Hello");
    console.log("gemini-2.5-flash SUCCESS");
  } catch (e) {
    console.error("gemini-2.5-flash FAILED:", e.message);
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello");
    console.log("gemini-1.5-flash SUCCESS");
  } catch (e) {
    console.error("gemini-1.5-flash FAILED:", e.message);
  }
}

testEmbedding();
