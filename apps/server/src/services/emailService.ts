import { emailQueue } from "../libs/emailQueue";


export async function sendEmailQueue(to: string, subject: string, body: string) {
  await emailQueue.add("send-email", {
    to,
    subject,
    body,
  });
}
