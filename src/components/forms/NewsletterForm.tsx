"use client";

import { useActionState } from "react";
import { subscribe, type FormState } from "@/app/actions";
import { footer } from "@/content/site";
import { ArrowRight } from "@/components/ui/Icons";
import styles from "./NewsletterForm.module.css";

const initial: FormState = { status: "idle" };

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initial);

  return (
    <form action={action} className={styles.form} noValidate={false}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className={styles.field} data-state={state.status}>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          defaultValue={state.values?.email}
          aria-describedby="newsletter-status"
          aria-invalid={state.status === "error" || undefined}
        />
        <button type="submit" className="btn btn--primary btn--small" disabled={pending}>
          {pending ? "Subscribing…" : footer.newsletter.button}
          <ArrowRight />
        </button>
      </div>
      <p id="newsletter-status" className={styles.status} data-state={state.status} role="status" aria-live="polite">
        {state.message ?? footer.newsletter.subtext}
      </p>
    </form>
  );
}
