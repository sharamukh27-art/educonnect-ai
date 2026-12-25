"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { enquirySchema, fieldErrors, type FieldErrors } from "@/lib/enquiry";
import { grades, subjects } from "@/lib/site";

type Status = "idle" | "sending" | "sent";

const pick = (list: readonly string[], value: string | null) =>
  value && list.includes(value) ? value : "";

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-navy">{label}</label>
      {hint && <p id={`${id}-hint`} className="text-base leading-snug">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-base font-semibold text-error">{error}</p>}
    </div>
  );
}

export function EnquiryForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  // Move focus to the first problem, or to the confirmation.
  useEffect(() => {
    if (Object.keys(errors).length) {
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [errors]);
  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    const values = { ...Object.fromEntries(data), consent: data.get("consent") === "on" };

    setFormError("");
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("sent");
        return;
      }
      setErrors(result.fields ?? {});
      const debug = process.env.NODE_ENV === "development" && result.debug?.message
        ? ` (${result.debug.message})`
        : "";
      setFormError(`${result.error ?? "Your enquiry was not sent. Try again in a minute."}${debug}`);
    } catch {
      setFormError("Your enquiry was not sent. Check your internet connection and try again.");
    }
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="max-w-2xl border-t-4 border-gold bg-paper p-7 outline-none sm:p-10">
        <h2>Your enquiry has been sent</h2>
        <p className="mt-3">A staff member will read it and call the number you gave.</p>
        <Link href="/courses" className="text-link mt-4 inline-flex min-h-11 items-center">Look through the courses</Link>
      </div>
    );
  }

  const aria = (name: keyof FieldErrors, hint = false) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": [hint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form ref={form} onSubmit={onSubmit} noValidate method="post" className="max-w-2xl space-y-6">
      <Field id="submitted_by" label="Who is filling in this form?" hint="If the student is under 18, a parent or guardian needs to send this." error={errors.submitted_by}>
        <select {...aria("submitted_by", true)} defaultValue="" className="field">
          <option value="" disabled>Choose one</option>
          <option value="parent_or_guardian">Parent or guardian</option>
          <option value="student_18_plus">Student aged 18 or over</option>
        </select>
      </Field>

      <Field id="student_name" label="Student's name" error={errors.student_name}>
        <input {...aria("student_name")} autoComplete="off" maxLength={80} className="field" />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="grade" label="Class" error={errors.grade}>
          <select {...aria("grade")} defaultValue={pick(grades, params.get("grade"))} className="field">
            <option value="" disabled>Choose a class</option>
            {grades.map((g) => <option key={g}>{g}</option>)}
          </select>
        </Field>
        <Field id="subject" label="Subject" error={errors.subject}>
          <select {...aria("subject")} defaultValue={pick(subjects, params.get("subject"))} className="field">
            <option value="" disabled>Choose a subject</option>
            {subjects.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field id="phone" label="Mobile number" error={errors.phone}>
          <input {...aria("phone")} type="tel" autoComplete="tel" maxLength={20} className="field" />
        </Field>
        <Field id="email" label="Email (optional)" error={errors.email}>
          <input {...aria("email")} type="email" autoComplete="email" maxLength={120} className="field" />
        </Field>
      </div>

      <Field id="message" label="Anything we should know? (optional)" hint="For example, topics they find hard, or questions about timing." error={errors.message}>
        <textarea {...aria("message", true)} rows={4} maxLength={1000} className="field" />
      </Field>

      {/* Honeypot. Hidden from people and screen readers; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input {...aria("consent")} type="checkbox" className="mt-1 size-6 shrink-0 accent-navy" />
          <label htmlFor="consent">
            You may store these details and contact me about admission.{" "}
            <Link href="/contact#privacy" className="text-link">How we use your details</Link>
          </label>
        </div>
        {errors.consent && <p id="consent-error" className="mt-1.5 text-base font-semibold text-error">{errors.consent}</p>}
      </div>

      {formError && <p role="alert" className="border-l-4 border-error bg-white p-4 font-semibold text-error">{formError}</p>}

      <button className="button w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? "Sending enquiry" : "Send enquiry"}
      </button>
    </form>
  );
}
