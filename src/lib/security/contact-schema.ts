import { z } from "zod";

export const MAX_CONTACT_BODY_BYTES = 16 * 1024;
export const MIN_FILL_TIME_MS = 3000;

const LINE_BREAK_PATTERN = /[\r\n\u2028\u2029]/;
const SINGLE_LINE_CONTROL_PATTERN = /[\x00-\x1f\x7f\u2028\u2029]/g;
const MULTILINE_CONTROL_PATTERN = /[\x00-\x09\x0b\x0c\x0e-\x1f\x7f\u2028\u2029]/g;

export function hasLineBreak(value: string): boolean {
  return LINE_BREAK_PATTERN.test(value);
}

export function sanitizeSingleLine(value: string): string {
  return value.replace(SINGLE_LINE_CONTROL_PATTERN, " ").replace(/\s+/g, " ").trim();
}

export function sanitizeMessage(value: string): string {
  return value.replace(/\r\n?/g, "\n").replace(MULTILINE_CONTROL_PATTERN, "").trim();
}

const singleLineField = (label: string, min: number, max: number) =>
  z
    .string()
    .refine((value) => !hasLineBreak(value), { message: `${label} cannot contain line breaks.` })
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(min, `${label} must be at least ${min} characters.`)
        .max(max, `${label} must be ${max} characters or fewer.`),
    );

export const contactPayloadSchema = z
  .object({
    name: singleLineField("Name", 2, 80),
    email: z
      .string()
      .refine((value) => !hasLineBreak(value), { message: "Email cannot contain line breaks." })
      .transform(sanitizeSingleLine)
      .pipe(
        z.email("Enter a valid email address.").max(254, "Email must be 254 characters or fewer."),
      ),
    subject: singleLineField("Subject", 3, 120),
    message: z
      .string()
      .transform(sanitizeMessage)
      .pipe(
        z
          .string()
          .min(10, "Message must be at least 10 characters.")
          .max(4000, "Message must be 4000 characters or fewer."),
      ),
    turnstileToken: z
      .string()
      .transform((v) => v.trim())
      .pipe(z.string().min(1, "Please complete the verification check.")),
    website: z.string().optional().default(""),
    formStartedAt: z.number().finite("Invalid form timing signal."),
  })
  .strict();

export type SanitizedContactPayload = z.infer<typeof contactPayloadSchema>;
