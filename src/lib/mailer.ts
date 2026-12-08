import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Sends site notifications from the EverGlow mailbox over SMTP (Hostinger by default).
 *
 *   SMTP_HOST   smtp.hostinger.com
 *   SMTP_PORT   465            (SSL; use 587 for STARTTLS)
 *   SMTP_USER   the full mailbox address, e.g. hello@everglowlk.com
 *   SMTP_PASS   that mailbox's password
 *   CONTACT_TO  optional — where notifications go (defaults to SMTP_USER)
 */

let transporter: Transporter | null = null;

function config() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  const port = Number(process.env.SMTP_PORT || 465);
  return {
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: { user, pass },
    to: process.env.CONTACT_TO || user,
    from: user,
  };
}

export function mailConfigured() {
  return config() !== null;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Rows of label/value pairs rendered as a plain-text and a simple HTML email. */
export async function sendNotification({
  subject,
  rows,
  replyTo,
}: {
  subject: string;
  rows: [label: string, value: string][];
  replyTo?: string;
}) {
  const cfg = config();
  if (!cfg) throw new Error("SMTP_USER / SMTP_PASS are not configured");

  transporter ??= nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: cfg.auth,
  });

  const filled = rows.filter(([, value]) => value);
  const text = filled.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#0b1f19">
      <h2 style="margin:0 0 16px;color:#00a884">${escapeHtml(subject)}</h2>
      <table cellpadding="8" cellspacing="0" style="border-collapse:collapse">
        ${filled
          .map(
            ([label, value]) => `<tr>
              <td style="vertical-align:top;color:#5f7770;white-space:nowrap"><strong>${escapeHtml(label)}</strong></td>
              <td style="white-space:pre-wrap">${escapeHtml(value)}</td>
            </tr>`,
          )
          .join("")}
      </table>
      <p style="margin-top:24px;color:#8ea49c;font-size:12px">Sent from the contact form on everglowlk.com</p>
    </div>`;

  await transporter.sendMail({
    from: { name: "EverGlow Website", address: cfg.from },
    to: cfg.to,
    replyTo,
    subject,
    text,
    html,
  });
}
