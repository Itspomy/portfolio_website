import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { faqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about working with Mamora — services, onboarding, pricing, and more.",
};

export default function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="Everything you need to know about working with Mamora. Can't find an answer? Just reach out."
      />
      <section className="py-16 md:py-24">
        <Container>
          <FAQAccordion items={faqs} />
        </Container>
      </section>
      <CTASection title="Still have questions?" subtitle="Book a free consultation and we'll answer everything." />
    </>
  );
}
