import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "@/content";
import { getEmailConfig } from "@/lib/email/config";
import { formatContactPlainText } from "@/lib/email/send-contact-email";
import { formatResumeUpdatedDate, getResumeInfo } from "@/lib/resume";
import { buildSecurityTxt, SECURITY_TXT_EXPIRES } from "@/lib/seo/security-txt";

describe("security.txt builder", () => {
  it("builds RFC 9116 disclosure text with NEXT_PUBLIC_SITE_URL canonical and no phone number", () => {
    const body = buildSecurityTxt(new URL("https://vaibhavsahu.dev"), "vaibhavsahu8840@gmail.com");
    expect(body).toContain("Contact: mailto:vaibhavsahu8840@gmail.com");
    expect(body).toContain(`Expires: ${SECURITY_TXT_EXPIRES}`);
    expect(body).toContain("Canonical: https://vaibhavsahu.dev/.well-known/security.txt");
    expect(body).not.toMatch(/\btel:/i);
  });
});

describe("resume updated metadata", () => {
  it("formats build-time mtime and reads real PDF timestamps when present", () => {
    expect(formatResumeUpdatedDate(new Date("2026-12-19T10:00:00Z"))).toBe("Dec 19, 2026");

    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "resume-stat-"));
    try {
      const pdfPath = path.join(tmp, "resume", "Vaibhav-Sahu-Resume.pdf");
      fs.mkdirSync(path.dirname(pdfPath), { recursive: true });
      fs.writeFileSync(pdfPath, "%PDF-1.4");
      const mtime = new Date("2026-12-19T00:00:00Z");
      fs.utimesSync(pdfPath, mtime, mtime);

      const info = getResumeInfo(site.resume, tmp);
      expect(info).toMatchObject({
        href: "/resume/Vaibhav-Sahu-Resume.pdf",
        updatedLabel: "Dec 19, 2026",
        updatedAtIso: "2026-12-19T00:00:00.000Z",
      });
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe("contact triage subject prefixing", () => {
  const emailConfig = getEmailConfig({
    CONTACT_TO_EMAIL: "vaibhavsahu8840@gmail.com",
    CONTACT_FROM_EMAIL: "Portfolio <onboarding@resend.dev>",
  });

  it("prefixes non-general reasons cleanly and keeps general subjects uncluttered", () => {
    const jobEmail = formatContactPlainText(emailConfig, {
      name: "Alex",
      email: "alex@company.com",
      reason: "job-opportunity",
      subject: "Backend Engineer",
      message: "Let us talk about a backend role.",
    });
    expect(jobEmail.subject).toBe("[Portfolio] [Job opportunity] Backend Engineer");
    expect(jobEmail.text).toContain("Reason: Job opportunity");

    const generalEmail = formatContactPlainText(emailConfig, {
      name: "Alex",
      email: "alex@company.com",
      reason: "general",
      subject: "Hello",
      message: "Quick question about your project.",
    });
    expect(generalEmail.subject).toBe("[Portfolio] Hello");
  });
});
