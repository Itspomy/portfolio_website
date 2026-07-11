import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

/** Consistent hero banner for interior pages. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface-2 pt-28 pb-14 md:pt-36 md:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
      />
      <Container className="relative text-center">
        <ScrollReveal>
          {eyebrow && (
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold tracking-wide text-secondary">
              {eyebrow}
            </span>
          )}
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-foreground md:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-5 max-w-2xl text-base text-foreground-muted md:text-lg">
              {subtitle}
            </p>
          )}
        </ScrollReveal>
      </Container>
    </section>
  );
}
