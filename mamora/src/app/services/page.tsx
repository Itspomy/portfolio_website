import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ServiceCard } from "@/components/common/ServiceCard";
import { CTASection } from "@/components/sections/CTASection";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Mamora's full-service offering: social media, branding, design, web development, SEO, content, advertising, video, photography, and strategy.",
};

const process = [
  { step: "01", title: "Discover", text: "We learn your goals, audience, and market." },
  { step: "02", title: "Strategize", text: "We craft a clear, measurable growth plan." },
  { step: "03", title: "Create", text: "We design and produce standout work." },
  { step: "04", title: "Grow", text: "We launch, measure, and optimize continuously." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything you need to grow"
        subtitle="Ten specialized services, delivered by one dedicated team — so your brand stays consistent and your results compound."
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ScrollReveal key={service.slug} delay={(i % 3) * 0.06}>
                <ServiceCard service={service} showBenefits />
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-2 py-16 md:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold text-secondary">
              How we work
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
              A simple, transparent process
            </h2>
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <ScrollReveal
                key={p.step}
                delay={i * 0.06}
                className="rounded-2xl border border-border bg-surface p-6 shadow-card"
              >
                <span className="font-heading text-4xl font-extrabold gradient-text">
                  {p.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-foreground-muted">{p.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection title="Not sure which service you need?" subtitle="Book a free consultation and we'll recommend the right mix for your goals and budget." />
    </>
  );
}
