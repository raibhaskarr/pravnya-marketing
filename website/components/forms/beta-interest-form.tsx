"use client";

import { FormEvent, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass = "w-full rounded-sm border border-border-strong bg-white px-4 py-3 font-normal text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15";

export function BetaInterestForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const startedRef = useRef(false);

  function markStarted() {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("beta_form_start", { path: window.location.pathname });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/beta-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error === "rate_limited" ? "A few submissions have already been received from this connection. Please try again later." : "We could not send that just now. Please try again.");
      }

      setStatus("success");
      trackEvent("join_beta", { role: String(payload.role), interest: String(payload.interest) });
      event.currentTarget.reset();
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError instanceof Error ? submissionError.message : "We could not send that just now. Please try again.");
      trackEvent("beta_form_error", { path: window.location.pathname });
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-forest/20 bg-forest-subtle p-8 shadow-s" role="status">
        <p className="text-lg font-semibold text-forest-dark">Thank you — we received your interest.</p>
        <p className="mt-3 leading-7 text-ink-secondary">We’ll be in touch personally with next steps for the beta.</p>
      </div>
    );
  }

  return (
    <form className="rounded-xl border border-border bg-surface p-6 shadow-s md:p-8" onSubmit={handleSubmit} onFocus={markStarted}>
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Your name
          <input required name="name" autoComplete="name" className={inputClass} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Email address
          <input required type="email" name="email" autoComplete="email" className={inputClass} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          I am a
          <select required name="role" defaultValue="" className={inputClass}>
            <option value="" disabled>Select one</option>
            <option value="parent">Parent or caregiver</option>
            <option value="therapist">Therapist or professional</option>
            <option value="centre">Therapy centre or school</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          What would you like to explore?
          <select required name="interest" defaultValue="" className={inputClass}>
            <option value="" disabled>Select one</option>
            <option value="parent-beta">The parent beta</option>
            <option value="centre-pilot">A centre or therapist pilot</option>
            <option value="both">Both</option>
            <option value="unsure">I’m not sure yet</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Country or city
          <input required name="location" autoComplete="address-level2" placeholder="For example, Dubai or Bengaluru" className={inputClass} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          What would you most like Pravnya to help with?
          <textarea required name="workflow" rows={4} className={inputClass} placeholder="A sentence or two is enough." />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Would you be open to trying it and sharing feedback?
          <select required name="feedback" defaultValue="" className={inputClass}>
            <option value="" disabled>Select one</option>
            <option value="yes">Yes — I can try it and share feedback</option>
            <option value="possibly">Possibly — I’d like to learn more</option>
            <option value="exploring">I’m mainly exploring it for now</option>
          </select>
        </label>
        <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
        <button type="submit" disabled={status === "submitting"} className="min-h-11 rounded-full bg-forest px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-forest-light disabled:cursor-wait disabled:opacity-60">
          {status === "submitting" ? "Sending…" : "Join the beta"}
        </button>
        {status === "error" ? <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p> : null}
        <p className="text-xs leading-5 text-ink-tertiary">We’ll only use your details to follow up about the beta. No diagnosis or payment details are needed.</p>
      </div>
    </form>
  );
}
