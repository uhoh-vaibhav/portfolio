import type { Metadata } from "next";
import { Callout } from "@/components/ui/callout";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" description="The best way to reach me is by email." />
      <Section>
        <Callout title="Scaffold">
          Built in Phase 3: contact form (validation, Turnstile, Resend), click-to-reveal phone
          number, and social links.
        </Callout>
      </Section>
    </>
  );
}
