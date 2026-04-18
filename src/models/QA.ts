import mongoose, { Schema, Document } from 'mongoose';

export interface IQA extends Document {
  studentId: mongoose.Types.ObjectId;
  question: string;
  answer: string;
  sources: { materialId: mongoose.Types.ObjectId; snippet: string }[];
  createdAt: Date;
}

const QASchema = new Schema<IQA>({
  studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  question: { type: String, required: true },
  answer: { type: String, required: true },
  sources: [{
    materialId: { type: Schema.Types.ObjectId, ref: 'Material' },
    snippet: { type: String }
  }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.QA || mongoose.model<IQA>('QA', QASchema);
