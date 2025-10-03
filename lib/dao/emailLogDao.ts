import { connectToDatabase } from "@/lib/mongodb";
import { EmailLog, type EmailLogDocument } from "@/lib/models/EmailLog";

export async function findEmailLogByHrEmail(hrEmail: string) {
  await connectToDatabase();
  return EmailLog.findOne({ hrEmail }).lean<EmailLogDocument | null>();
}

export async function createEmailLog(data: {
  hrEmail: string;
  hrName?: string;
  companyName: string;
  jobRole: string;
  status?: string;
}) {
  await connectToDatabase();
  const doc = new EmailLog({ ...data });
  await doc.save();
  return doc.toObject();
}


