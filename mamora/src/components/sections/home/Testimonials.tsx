import Image from "next/image";
import { FaQuoteLeft, FaStar } from "react-icons/fa6";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-surface-2 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by the brands we serve"
          subtitle="We measure our success by the growth and trust of our clients."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <ScrollReveal
              key={t.name}
              delay={i * 0.06}
              className="flex h-full flex-col rounded-2xl border border-border bg-surface p-7 shadow-card"
            >
              <FaQuoteLeft className="h-6 w-6 text-secondary/40" aria-hidden="true" />
              <p className="mt-4 flex-1 text-foreground">“{t.quote}”</p>
              <div className="mt-6 flex items-center gap-4">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-foreground-muted">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <FaStar key={s} className="h-4 w-4" />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
