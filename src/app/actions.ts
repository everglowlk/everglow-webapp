"use server";

import { contact } from "@/content/site";
import { mailConfigured, sendNotification } from "@/lib/mailer";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<string, string>>;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9 ()-]{7,20}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function field(formData: FormData, name: string, max = 200) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Emails the submission to the EverGlow inbox (see src/lib/mailer.ts).
 * Without SMTP settings: logs in development, and fails in production so nobody is told "sent" when it wasn't.
 */
async function deliver(mail: Parameters<typeof sendNotification>[0]) {
  if (mailConfigured()) {
    await sendNotification(mail);
    return;
  }
  if (process.env.NODE_ENV !== "production") {
    console.info("[SMTP not configured — development log only]", mail.subject, Object.fromEntries(mail.rows));
    return;
  }
  throw new Error("SMTP_USER / SMTP_PASS are not configured");
}

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot: real visitors never see or fill this field.
  if (field(formData, "website")) return { status: "success", message: "Thank you — your enquiry is on its way." };

  const values = {
    name: field(formData, "name", 120),
    company: field(formData, "company", 160),
    email: field(formData, "email", 160),
    phone: field(formData, "phone", 32),
    type: field(formData, "type", 80),
    date: field(formData, "date", 10),
    vision: field(formData, "vision", 4000),
  };

  const fieldErrors: Record<string, string> = {};
  if (values.name.length < 2) fieldErrors.name = "Please tell us your name.";
  if (!EMAIL_RE.test(values.email)) fieldErrors.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(values.phone)) fieldErrors.phone = "Please enter a valid phone number.";
  if (!(contact.categories as readonly string[]).includes(values.type)) fieldErrors.type = "Please choose an event type.";
  if (!DATE_RE.test(values.date)) fieldErrors.date = "Please choose a preferred date.";
  if (values.vision.length < 10) fieldErrors.vision = "A sentence or two about your vision helps us prepare.";

  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  try {
    await deliver({
      subject: `New enquiry: ${values.type} — ${values.name}`,
      replyTo: `${values.name} <${values.email}>`,
      rows: [
        [contact.labels.name, values.name],
        ["Company / Organisation", values.company],
        [contact.labels.email, values.email],
        [contact.labels.phone, values.phone],
        [contact.labels.type, values.type],
        [contact.labels.date, values.date],
        [contact.labels.vision, values.vision],
      ],
    });
  } catch (error) {
    console.error("Enquiry delivery failed", error);
    return {
      status: "error",
      message: `We couldn’t send your enquiry just now. Please email ${contact.email} or call ${contact.phone}.`,
      values,
    };
  }

  return {
    status: "success",
    message: `Thank you, ${values.name.split(" ")[0]}. ${contact.responseNote}`,
  };
}

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = field(formData, "email", 160);
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address.", values: { email } };
  }
  try {
    await deliver({
      subject: `New newsletter sign-up: ${email}`,
      replyTo: email,
      rows: [
        ["Email", email],
        ["Signed up", new Date().toISOString()],
      ],
    });
  } catch (error) {
    console.error("Newsletter delivery failed", error);
    return { status: "error", message: "Something went wrong — please try again shortly.", values: { email } };
  }
  return { status: "success", message: "You’re in. Stay in the glow." };
}
