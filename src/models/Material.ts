import mongoose, { Schema, Document } from 'mongoose';

export interface IMaterial extends Document {
  title: string;
  fileType: string;
  storageUrl: string;
  staffId: mongoose.Types.ObjectId;
  processed: boolean;
  chunks: { text: string; embedding: number[]; metadata: any }[];
  createdAt: Date;
}

const MaterialSchema = new Schema<IMaterial>({
  title: { type: String, required: true },
  fileType: { type: String, required: true },
  storageUrl: { type: String, required: true },
  staffId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  processed: { type: Boolean, default: false },
  chunks: [{
    text: { type: String },
    embedding: { type: [Number] },
    metadata: { type: Schema.Types.Mixed }
  }],
  createdAt: { type: Date, default: Date.now },
});

// For Atlas Vector Search, you would typically define an index on the embedding field.
// This model will be used to store the raw text and embeddings for RAG.

export default mongoose.models.Material || mongoose.model<IMaterial>('Material', MaterialSchema);
