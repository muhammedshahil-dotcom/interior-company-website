import express from "express";
import Contact from "../models/Contact.js";
import { authRequired } from "../middleware/auth.js";
import nodemailer from "nodemailer";

const router = express.Router();

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

router.post("/", authRequired, async (req, res) => {
  const { name, email, phone, projectType, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "Name, email, and message are required." });
  }

  try {
    // Persist inquiry even if email delivery later fails
    const entry = await Contact.create({ name, email, phone, projectType, message });

    const { EMAIL_USER, EMAIL_PASS } = process.env;
    const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "contact.elorainteriors@gmail.com";
    if (!EMAIL_USER || !EMAIL_PASS) {
      console.error("Missing EMAIL_USER or EMAIL_PASS");
      return res.status(503).json({
        message: "Inquiry received but email not configured",
        id: entry._id,
        emailStatus: "not_configured",
      });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.zoho.in",
      port: 465,
      secure: true,
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    const companyMail = {
      from: `"Elora Interiors" <${EMAIL_USER}>`,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: "New Contact Form Submission",
      html: `
        <h2>New Inquiry</h2>
        <p><b>Name:</b> ${escapeHtml(name)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Phone:</b> ${escapeHtml(phone || "Not provided")}</p>
        <p><b>Project Type:</b> ${escapeHtml(projectType || "Not provided")}</p>
        <p><b>Message:</b> ${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    };

    const replyMail = {
      from: `"Elora Interiors" <${EMAIL_USER}>`,
      to: email,
      subject: "We received your message",
      html: `
        <h2>Thanks for contacting Elora Interiors</h2>
        <p>Hi ${escapeHtml(name)},</p>
        <p>We have received your message and our team will contact you within 24 hours.</p>
        <p>Regards,<br/>Elora Interiors</p>
      `,
    };

    console.log("Sending email via Zoho SMTP...");

    await transporter.sendMail(companyMail);
    transporter.sendMail(replyMail).catch((err) => {
      console.error("Customer confirmation email failed:", err);
    });

    return res.status(200).json({
      message: "Your message was delivered to Elora Interiors",
      id: entry._id,
      emailStatus: "sent",
    });
  } catch (error) {
    console.error("Contact submission failed", error);
    res.status(500).json({ message: "Unable to process request right now." });
  }
});

export default router;
