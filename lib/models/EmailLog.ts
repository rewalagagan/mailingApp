import mongoose, { Schema, model, models } from "mongoose";

export interface EmailLogDocument extends mongoose.Document {
  hrEmail: string;
  hrName?: string;
  companyName: string;
  jobRole: string;
  status: string; // e.g., "sent", "failed"
  createdAt: Date;
  updatedAt: Date;
}

const EmailLogSchema = new Schema<EmailLogDocument>(
  {
    hrEmail: { type: String, required: true, unique: true, index: true },
    hrName: { type: String },
    companyName: { type: String, required: true },
    jobRole: { type: String, required: true },
    status: { type: String, required: true, default: "sent" },
  },
  { timestamps: true }
);

export const EmailLog =
  (models.EmailLog as mongoose.Model<EmailLogDocument>) ||
  model<EmailLogDocument>("EmailLog", EmailLogSchema);


