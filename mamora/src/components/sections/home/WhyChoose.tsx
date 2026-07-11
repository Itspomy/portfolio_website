import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { whyChoose } from "@/data/content";

export function WhyChoose() {
  return (
    <section className="bg-surface-2 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Mamora"
          title="A partner, not just a provider"
          subtitle="We combine creativity, data, and genuine care to deliver growth you can measure."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((feature, i) => (
            <ScrollReveal
              key={feature.title}
              delay={i * 0.06}
              className="rounded-2xl border border-border bg-surface p-6 shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {feature.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
