"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import connectToDatabase from "@/lib/mongodb";
import Material from "@/models/Material";
import User from "@/models/User";
import { chunkText } from "@/lib/chunker";
import { generateEmbeddings, getGeminiModel } from "@/lib/gemini";
import { syncUser } from "@/lib/auth-sync";
// @ts-ignore
import * as pdfImport from "pdf-parse";
const pdf = (pdfImport as any).default || pdfImport;
import mammoth from "mammoth";


export async function uploadMaterialsAction(formData: FormData) {
  try {
    const user = await syncUser();
    if (!user || user.role !== 'STAFF') {
      return { success: false, error: "Only staff can upload materials" };
    }

    const files = formData.getAll('files') as File[];
    if (!files || files.length === 0) {
      return { success: false, error: "No files were provided for upload." };
    }

    for (const file of files) {
      let text = "";
      const buffer = Buffer.from(await file.arrayBuffer());
      const fileNameLower = file.name.toLowerCase();
      const mimeType = file.type;

      try {
        if (mimeType === "application/pdf" || fileNameLower.endsWith(".pdf")) {
          const data = await pdf(buffer);
          text = data.text || "";
        } else if (
          mimeType.includes("wordprocessingml") ||
          fileNameLower.endsWith(".docx")
        ) {
          const result = await mammoth.extractRawText({ buffer });
          text = result.value || "";
        } else if (
          mimeType.startsWith("image/") ||
          /\.(png|jpe?g|webp)$/i.test(fileNameLower)
        ) {
          const model = getGeminiModel();
          const imageMime = mimeType || (fileNameLower.endsWith(".png") ? "image/png" : "image/jpeg");
          const result = await model.generateContent([
            "Extract all readable text from this image as exactly as possible. If it's a diagram, describe it briefly.",
            { inlineData: { data: buffer.toString("base64"), mimeType: imageMime } }
          ]);
          text = result.response.text();
        } else if (mimeType === "text/plain" || fileNameLower.endsWith(".txt")) {
          text = buffer.toString("utf-8");
        }
      } catch (parseError: any) {
        console.error(`Error parsing file ${file.name}:`, parseError);
        return { 
          success: false, 
          error: `Failed to extract text from "${file.name}": ${parseError.message || 'Corrupt or unsupported format'}` 
        };
      }

      if (!text || text.trim().length === 0) {
        return {
          success: false,
          error: `Could not extract any readable text from "${file.name}". Please ensure the file contains valid text.`
        };
      }

      const chunks = chunkText(text);
      
      // Process chunks in parallel batches to avoid serverless timeout
      const BATCH_SIZE = 5;
      const chunksWithEmbeddings: { text: string; embedding: number[]; metadata: { fileName: string; type: string } }[] = [];
      for (let i = 0; i < chunks.length; i += BATCH_SIZE) {
        const batch = chunks.slice(i, i + BATCH_SIZE);
        const embeddings = await Promise.all(
          batch.map(chunk => generateEmbeddings(chunk))
        );
        batch.forEach((chunk, idx) => {
          chunksWithEmbeddings.push({
            text: chunk,
            embedding: embeddings[idx],
            metadata: { fileName: file.name, type: file.type }
          });
        });
      }

      await Material.create({
        title: file.name,
        fileType: file.type || "application/octet-stream",
        storageUrl: "stored_in_db",
        staffId: user._id,
        processed: true,
        chunks: chunksWithEmbeddings
      });
    }

    return { success: true };
  } catch (err: any) {
    console.error("Upload error:", err);
    return { success: false, error: err.message || "Failed to process files" };
  }
}

export async function postNotificationAction(content: string) {
  try {
    const user = await syncUser();
    if (!user || user.role !== 'STAFF') {
      return { success: false, error: "Unauthorized" };
    }

    const Notification = (await import("@/models/Notification")).default;
    await Notification.create({
      content,
      staffId: user._id
    });

    return { success: true };
  } catch (err: any) {
    return { success: false, error: "Failed to post notification" };
  }
}

export async function deleteMaterialAction(materialId: string) {
  try {
    const user = await syncUser();
    if (!user || user.role !== 'STAFF') {
      return { success: false, error: "Only staff can delete materials" };
    }

    await connectToDatabase();
    
    // Verify ownership before deleting
    const material = await Material.findOne({ _id: materialId, staffId: user._id });
    if (!material) {
      return { success: false, error: "Material not found or you don't have permission to delete it" };
    }

    await Material.deleteOne({ _id: materialId });

    return { success: true };
  } catch (err: any) {
    console.error("Delete error:", err);
    return { success: false, error: err.message || "Failed to delete material" };
  }
}
