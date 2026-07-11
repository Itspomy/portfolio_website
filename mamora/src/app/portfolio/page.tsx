import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { PortfolioGallery } from "@/components/sections/PortfolioGallery";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse Mamora's case studies and results across branding, web development, social media, SEO, and advertising.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Work that moves the numbers"
        subtitle="Filter by discipline to see how we've helped brands grow — with real, measurable results."
      />
      <section className="py-16 md:py-24">
        <Container>
          <PortfolioGallery />
        </Container>
      </section>
      <CTASection title="Want results like these?" />
    </>
  );
}
