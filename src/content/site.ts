import { siteConfigSchema } from "./schemas";

export const site = siteConfigSchema.parse({
  siteName: "Vaibhav Sahu",
  designation: "Backend-focused Full-Stack Developer",
  intro: {
    // TODO(content): supply your 2-3 line introduction, then set placeholder to false.
    text: "Introduction copy pending.",
    placeholder: true,
  },
  availabilityText: "Open to Full-Time Opportunities and Internships",
  publicEmail: "vaibhavsahu8840@gmail.com",
  resume: {
    // Replace the resume by replacing this one file in /public. No component changes needed.
    path: "/resume/Vaibhav-Sahu-Resume.pdf",
    downloadName: "Vaibhav-Sahu-Resume.pdf",
    label: "Download Resume",
  },
  avatar: {
    // Avatar creation is a separate track. When the asset exists, set `src` (e.g. "/avatar/hero.avif").
    decorative: true,
  },
});
