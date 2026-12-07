"use client";

import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";
const inputClass = "w-full rounded-sm border border-border-strong bg-white px-4 py-3 font-normal text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error === "rate_limited" ? "A few messages have already been sent from this connection. Please try again later." : "We could not send that just now. Please try again.");
      setStatus("success");
      trackEvent("contact_submit", { role: String(payload.role) });
      event.currentTarget.reset();
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError instanceof Error ? submissionError.message : "We could not send that just now. Please try again.");
    }
  }

  if (status === "success") return <div className="mx-auto max-w-2xl rounded-xl border border-forest/20 bg-forest-subtle p-8 shadow-s" role="status"><p className="text-lg font-semibold text-forest-dark">Thank you — we received your message.</p><p className="mt-3 leading-7 text-ink-secondary">We’ll get back to you within one working day.</p></div>;

  return (
    <form className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-s md:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm font-semibold text-ink">Your name<input required name="name" autoComplete="name" className={inputClass} /></label>
        <label className="grid gap-2 text-sm font-semibold text-ink">Email address<input required type="email" name="email" autoComplete="email" className={inputClass} /></label>
        <label className="grid gap-2 text-sm font-semibold text-ink">I am a<select required name="role" defaultValue="" className={inputClass}><option value="" disabled>Select one</option><option value="parent">Parent</option><option value="therapist">Therapist or professional</option><option value="centre">School or centre</option><option value="investor">Investor</option><option value="journalist">Journalist</option><option value="other">Other</option></select></label>
        <label className="grid gap-2 text-sm font-semibold text-ink">Subject<input name="subject" className={inputClass} /></label>
        <label className="grid gap-2 text-sm font-semibold text-ink">Message<textarea required name="message" rows={6} className={inputClass} /></label>
        <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
        <button type="submit" disabled={status === "submitting"} className="min-h-11 rounded-full bg-forest px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-forest-light disabled:cursor-wait disabled:opacity-60">{status === "submitting" ? "Sending…" : "Send message"}</button>
        {status === "error" ? <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p> : null}
        <p className="text-xs leading-5 text-ink-tertiary">We’ll only use your details to respond to this message.</p>
      </div>
    </form>
  );
}
