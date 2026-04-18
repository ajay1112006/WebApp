"use server";

import { auth } from "@clerk/nextjs/server";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import QA from "@/models/QA";
import { findRelevantChunks } from "@/lib/vector-store";
import { getGeminiModel } from "@/lib/gemini";
import { syncUser } from "@/lib/auth-sync";

export async function askQuestionAction(question: string) {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Unauthorized" };

  try {
    const user = await syncUser();
    
    if (!user) return { success: false, error: "Unauthorized" };

    // 1. Retrieve context
    const contextResults = await findRelevantChunks(question);
    const contextText = contextResults
      .map(r => `[Source: ${r.source}]\n${r.text}`)
      .join("\n\n");

    // 2. Draft prompt
    const prompt = `
      You are the Book Emulator AI Assistant. Answer the student's question based strictly on the provided materials below.
      
      STUDENT QUESTION: "${question}"
      
      PROVIDED MATERIALS:
      ${contextText}
      
      INSTRUCTIONS:
      1. Use bullet-point format with concise definitions for key concepts.
      2. Cite specifically which material you are using for each part of your answer using [Source: Material Name].
      3. If the provided materials do not contain the answer, use your general knowledge but preface those sections with "Supplementary Knowledge:".
      4. If you use general knowledge, try to explain how it relates to the provided materials if possible.
      5. Keep the tone professional, educational, and encouraging.
    `;

    // 3. Generate content with Gemini
    const model = getGeminiModel();
    const result = await model.generateContent(prompt);
    const answer = result.response.text();

    // 4. Save to DB
    const qa = await QA.create({
      studentId: user._id,
      question,
      answer,
      sources: contextResults.map(r => ({ materialId: null, snippet: r.text.slice(0, 100) }))
    });

    return { 
      success: true, 
      answer, 
      sources: Array.from(new Set(contextResults.map(r => r.source)))
    };

  } catch (err: any) {
    console.error("QA Error:", err);
    return { success: false, error: "Failed to generate answer. Please try again." };
  }
}
