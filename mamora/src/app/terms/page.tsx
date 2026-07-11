import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { LegalContent, type LegalSection } from "@/components/common/LegalContent";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms and conditions governing your use of the ${siteConfig.name} website and services.`,
};

const sections: LegalSection[] = [
  {
    heading: "Acceptance of Terms",
    body: [
      `By accessing or using the ${siteConfig.name} website and services, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services.`,
    ],
  },
  {
    heading: "Services",
    body: [
      "We provide digital marketing, branding, design, web development, and related services as described on our website or in a separate agreement. Specific deliverables, timelines, and fees are defined in your engagement or proposal.",
    ],
  },
  {
    heading: "Client Responsibilities",
    body: [
      "You agree to provide accurate information and timely feedback, and to hold the rights to any materials you provide to us for use in your projects.",
    ],
  },
  {
    heading: "Payment",
    body: [
      "Fees are payable as set out in your plan or agreement. Late payments may result in paused work. All fees are exclusive of applicable taxes unless stated otherwise.",
    ],
  },
  {
    heading: "Intellectual Property",
    body: [
      "Upon full payment, ownership of final deliverables transfers to you, except for third-party assets and our pre-existing tools, which remain the property of their respective owners.",
    ],
  },
  {
    heading: "Limitation of Liability",
    body: [
      "To the fullest extent permitted by law, our liability arising from the services is limited to the fees paid for the specific services giving rise to the claim.",
    ],
  },
  {
    heading: "Termination",
    body: [
      "Either party may terminate an ongoing engagement with reasonable notice as defined in the agreement. Fees for work completed up to termination remain payable.",
    ],
  },
  {
    heading: "Contact Us",
    body: [
      `Questions about these Terms & Conditions can be sent to ${siteConfig.email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" />
      <LegalContent updated="January 2026" sections={sections} />
    </>
  );
}
