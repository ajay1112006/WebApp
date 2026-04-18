import connectToDatabase from "./mongodb";
import Material from "@/models/Material";
import { generateEmbeddings } from "./gemini";

export interface SearchResult {
  text: string;
  source: string;
  score: number;
}

export async function findRelevantChunks(query: string, limit: number = 5): Promise<SearchResult[]> {
  const queryEmbedding = await generateEmbeddings(query);
  
  await connectToDatabase();
  
  // In a real production environment with MongoDB Atlas, you would use:
  // const results = await Material.aggregate([
  //   {
  //     $vectorSearch: {
  //       index: "vector_index",
  //       path: "chunks.embedding",
  //       queryVector: queryEmbedding,
  //       numCandidates: 100,
  //       limit: limit
  //     }
  //   }
  // ]);

  // For this implementation, we'll do a basic retrieval of materials 
  // and manual similarity matching (fallback for smaller datasets)
  const materials = await Material.find({ processed: true }).lean();
  
  const allResults: SearchResult[] = [];
  
  for (const material of (materials as any[])) {
    for (const chunk of material.chunks) {
      const score = cosineSimilarity(queryEmbedding, chunk.embedding);
      allResults.push({
        text: chunk.text,
        source: material.title,
        score
      });
    }
  }

  // Sort by score and take top N
  return allResults
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function cosineSimilarity(vecA: number[], vecB: number[]): number {
  let dotProduct = 0;
  let mA = 0;
  let mB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    mA += vecA[i] * vecA[i];
    mB += vecB[i] * vecB[i];
  }
  mA = Math.sqrt(mA);
  mB = Math.sqrt(mB);
  return dotProduct / (mA * mB);
}
