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
    
    for (const file of files) {
      let text = "";
      const buffer = Buffer.from(await file.arrayBuffer());

      if (file.type === "application/pdf") {
        const data = await pdf(buffer);
        text = data.text;
      } else if (file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        const result = await mammoth.extractRawText({ buffer });
        text = result.value;
      } else if (file.type.startsWith("image/")) {
        const model = getGeminiModel();
        const result = await model.generateContent([
          "Extract all readable text from this image as exactly as possible. If it's a diagram, describe it briefly.",
          { inlineData: { data: buffer.toString("base64"), mimeType: file.type } }
        ]);
        text = result.response.text();
      } else if (file.type === "text/plain") {
        text = buffer.toString("utf-8");
      }

      if (!text || text.trim().length === 0) continue;

      const chunks = chunkText(text);
      
      // Process chunks in batches to avoid rate limits
      const chunksWithEmbeddings = [];
      for (const chunk of chunks) {
        const embedding = await generateEmbeddings(chunk);
        chunksWithEmbeddings.push({
          text: chunk,
          embedding,
          metadata: { fileName: file.name, type: file.type }
        });
      }

      await Material.create({
        title: file.name,
        fileType: file.type,
        storageUrl: "stored_in_db", // For this demo, we store text in chunks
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
