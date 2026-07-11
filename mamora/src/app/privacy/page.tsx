import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { LegalContent, type LegalSection } from "@/components/common/LegalContent";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your personal information.`,
};

const sections: LegalSection[] = [
  {
    heading: "Introduction",
    body: [
      `${siteConfig.name} ("we", "us", or "our") respects your privacy and is committed to protecting your personal data. This policy explains how we collect and use information when you visit our website or engage our services.`,
    ],
  },
  {
    heading: "Information We Collect",
    body: [
      "We may collect information you provide directly, such as your name, email address, phone number, and company details when you submit a contact form or sign up for our services.",
      "We also collect limited technical information automatically, such as your IP address, browser type, and pages visited, to improve our website experience.",
    ],
  },
  {
    heading: "How We Use Your Information",
    body: [
      "We use your information to respond to enquiries, deliver our services, improve our website, and — where you have consented — send you relevant updates.",
      "We do not sell your personal information to third parties.",
    ],
  },
  {
    heading: "Cookies",
    body: [
      "Our website may use cookies and similar technologies to remember your preferences and analyze traffic. You can control cookies through your browser settings.",
    ],
  },
  {
    heading: "Data Security",
    body: [
      "We implement reasonable technical and organizational measures to protect your data against unauthorized access, loss, or misuse.",
    ],
  },
  {
    heading: "Your Rights",
    body: [
      "Depending on your location, you may have the right to access, correct, or delete your personal data, and to object to certain processing. To exercise these rights, contact us using the details below.",
    ],
  },
  {
    heading: "Contact Us",
    body: [
      `If you have any questions about this Privacy Policy, please contact us at ${siteConfig.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <LegalContent updated="January 2026" sections={sections} />
    </>
  );
}
