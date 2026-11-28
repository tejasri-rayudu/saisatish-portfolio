import nodemailer from "nodemailer";

const sendEmail = async ({ subject, text, replyTo }) => {
  // If email details are not set in .env, do nothing
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    replyTo,
    subject,
    text,
  });
};

export default sendEmail;