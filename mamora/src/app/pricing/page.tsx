import type { Metadata } from "next";
import { FaCheck, FaStar } from "react-icons/fa6";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { plans } from "@/data/pricing";
import { faqs } from "@/data/faq";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing. Choose the Starter, Professional, or Enterprise plan that fits your growth goals.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Plans that grow with you"
        subtitle="Transparent monthly pricing with no hidden fees. Upgrade, downgrade, or cancel anytime."
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <ScrollReveal
                key={plan.name}
                delay={i * 0.08}
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border bg-surface p-8 shadow-card",
                  plan.featured
                    ? "border-secondary shadow-soft lg:-translate-y-4"
                    : "border-border"
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-secondary px-4 py-1 text-xs font-semibold text-white">
                    <FaStar className="h-3 w-3" /> Most popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="mt-2 text-sm text-foreground-muted">
                  {plan.description}
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-foreground">
                    {plan.price}
                  </span>
                  <span className="pb-1 text-foreground-muted">{plan.cadence}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-foreground-muted">
                      <FaCheck className="mt-0.5 h-4 w-4 flex-none text-secondary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  href="/contact"
                  variant={plan.featured ? "primary" : "outline"}
                  className="mt-8 w-full"
                >
                  {plan.cta}
                </Button>
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-foreground-muted">
            All plans include a dedicated account lead, monthly reporting, and no
            long-term lock-in.
          </p>
        </Container>
      </section>

      <section className="bg-surface-2 py-16 md:py-24">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold text-secondary">
              Questions
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
              Pricing FAQs
            </h2>
          </div>
          <FAQAccordion items={faqs.slice(4)} />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
