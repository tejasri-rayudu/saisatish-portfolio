import Message from "../models/Message.js";
import sendEmail from "../utils/sendEmail.js";

// Visitor sends a message from the contact form
export const sendMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ message: "Name, email and message are required" });
  }

  const saved = await Message.create({ name, email, subject, message });

  // Send the email in the background, so the visitor does not wait for it
  sendEmail({
    subject: `New portfolio message from ${name}`,
    text: `From: ${name} <${email}>\nSubject: ${subject || "-"}\n\n${message}`,
    replyTo: email,
  }).catch((err) => console.log("Email not sent:", err.message));

  res.status(201).json({ message: "Message sent. Thank you!", id: saved._id });
};

// Admin reads all messages
export const getMessages = async (req, res) => {
  res.json(await Message.find().sort({ createdAt: -1 }));
};

// Admin deletes a message
export const deleteMessage = async (req, res) => {
  const msg = await Message.findByIdAndDelete(req.params.id);
  if (!msg) return res.status(404).json({ message: "Message not found" });
  res.json({ message: "Message deleted" });
};