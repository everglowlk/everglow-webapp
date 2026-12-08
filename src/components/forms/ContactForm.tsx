"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitEnquiry, type FormState } from "@/app/actions";
import { contact, services } from "@/content/site";
import { ArrowRight } from "@/components/ui/Icons";
import styles from "./ContactForm.module.css";

const initial: FormState = { status: "idle" };

/** Maps `?type=<service-slug>` (from service-page CTAs) to an enquiry category. */
function categoryFromQuery(): string {
  const type = new URLSearchParams(window.location.search).get("type");
  if (!type) return "";
  const match = services.find((s) => s.slug === type);
  return match?.enquiry ?? "";
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const [preset, setPreset] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL once on mount; avoids a Suspense boundary for useSearchParams
    setPreset(categoryFromQuery());
  }, []);

  useEffect(() => {
    if (state.status === "error" && state.fieldErrors) {
      const first = Object.keys(state.fieldErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else if (state.status === "success") {
      statusRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div className={styles.success}>
        <p className="eyebrow">Enquiry sent</p>
        <p ref={statusRef} tabIndex={-1} className={styles.successText} role="status">
          {state.message}
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.fieldErrors ?? {};
  const fieldProps = (name: string) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": err[name] ? true : undefined,
    "aria-describedby": err[name] ? `f-${name}-error` : undefined,
  });
  const error = (name: string) =>
    err[name] ? (
      <span id={`f-${name}-error`} className={styles.error}>
        {err[name]}
      </span>
    ) : null;

  return (
    <form ref={formRef} action={action} className={styles.form}>
      <div className={styles.grid}>
        <label className={styles.field}>
          <span className={styles.label}>{contact.labels.name}</span>
          <input {...fieldProps("name")} type="text" autoComplete="name" required minLength={2} defaultValue={v.name} />
          {error("name")}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>{contact.labels.company}</span>
          <input {...fieldProps("company")} type="text" autoComplete="organization" defaultValue={v.company} />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>{contact.labels.email}</span>
          <input {...fieldProps("email")} type="email" autoComplete="email" required defaultValue={v.email} />
          {error("email")}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>{contact.labels.phone}</span>
          <input {...fieldProps("phone")} type="tel" autoComplete="tel" required placeholder="+94" defaultValue={v.phone} />
          {error("phone")}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>{contact.labels.type}</span>
          <select key={preset || "none"} {...fieldProps("type")} required defaultValue={v.type ?? preset}>
            <option value="" disabled>
              Choose one…
            </option>
            {contact.categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {error("type")}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>{contact.labels.date}</span>
          <input {...fieldProps("date")} type="date" required defaultValue={v.date} />
          {error("date")}
        </label>

        <label className={`${styles.field} ${styles.full}`}>
          <span className={styles.label}>{contact.labels.vision}</span>
          <textarea {...fieldProps("vision")} rows={6} required minLength={10} defaultValue={v.vision} />
          {error("vision")}
        </label>

        {/* Honeypot — hidden from people, tempting to bots. */}
        <label className={styles.trap} aria-hidden>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.footer}>
        <button type="submit" className="btn btn--primary" disabled={pending}>
          {pending ? "Sending…" : contact.submit}
          <ArrowRight />
        </button>
        <p className={styles.status} role="status" aria-live="polite" data-state={state.status}>
          {state.status === "error" ? state.message : contact.responseNote}
        </p>
      </div>
    </form>
  );
}
