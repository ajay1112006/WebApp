import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function listModels() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  try {
    // Note: The library currently doesn't have a direct 'listModels' on genAI object 
    // in the same way as the REST API, but we can try to use the base API.
    console.log("Testing text-embedding-004...");
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent("Hello world");
    console.log("Success with text-embedding-004!");
  } catch (e: any) {
    console.error("Error with text-embedding-004:", e.message);
    
    try {
      console.log("Testing models/gemini-embedding-001...");
      const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
      const result = await model.embedContent("Hello world");
      console.log("Success with gemini-embedding-001!");
    } catch (e2: any) {
      console.error("Error with gemini-embedding-001:", e2.message);
    }
  }
}

listModels();
