import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";

/** Reusable contact call-to-action band used across pages. */
export function CTASection({
  title = "Ready to grow with a partner who cares?",
  subtitle = "Book a free consultation and get a tailored plan to reach your ideal customers.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <ScrollReveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-secondary px-6 py-14 text-center shadow-soft md:px-16 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"
          />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-bold text-white md:text-4xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/85">
            {subtitle}
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="accent" size="lg">
              Get a Free Consultation
            </Button>
            <Button href="/pricing" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              View Pricing
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
