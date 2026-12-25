import { z } from "zod";
import { grades, subjects } from "./site";

/** Accepts 98765 43210, +91 98765-43210 or 098765 43210. Returns 10 digits, or "" if invalid. */
export function normalisePhone(input: string): string {
  const compact = input.replace(/[\s()-]/g, "");
  const match = compact.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return match ? match[1] : "";
}

/** The same rules run in the browser (for quick feedback) and on the server (for safety). */
export const enquirySchema = z.object({
  student_name: z
    .string()
    .trim()
    .min(2, "Enter the student's name.")
    .max(80, "Keep the name under 80 characters."),
  submitted_by: z.enum(["parent_or_guardian", "student_18_plus"], {
    message: "Choose who is filling in this form.",
  }),
  phone: z
    .string()
    .max(20, "Enter a 10-digit Indian mobile number.")
    .transform(normalisePhone)
    .refine((v) => v !== "", "Enter a 10-digit Indian mobile number."),
  email: z
    .string()
    .trim()
    .max(120, "Keep the email under 120 characters.")
    .email("Check the email address, or leave it blank.")
    .or(z.literal("")),
  grade: z.enum(grades, { message: "Choose a class." }),
  subject: z.enum(subjects, { message: "Choose a subject." }),
  message: z.string().trim().max(1000, "Keep the message under 1,000 characters."),
  consent: z
    .boolean()
    .refine((v) => v, "We need your permission before we can store these details."),
});

export type Enquiry = z.output<typeof enquirySchema>;
export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof Enquiry;
    out[key] ??= issue.message;
  }
  return out;
}
