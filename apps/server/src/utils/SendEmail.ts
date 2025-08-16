import { resend } from "../libs/resend";

const AdminEmail = process.env.ADMIN_EMAIL!;
export const sendEmail = async (
  email: string,
  subject: string,
  text: string
) => {
  await resend.emails.send({
    from: AdminEmail,
    to: email,
    subject,
    text,
  });
};
