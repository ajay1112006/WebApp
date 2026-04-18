import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
  content: string;
  staffId: mongoose.Types.ObjectId;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>({
  content: { type: String, required: true },
  staffId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);
