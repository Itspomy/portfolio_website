import { Container } from "@/components/ui/Container";

export type LegalSection = { heading: string; body: string[] };

/** Renders a legal document (privacy, terms) with consistent styling. */
export function LegalContent({
  updated,
  sections,
}: {
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <p className="text-sm text-foreground-muted">Last updated: {updated}</p>
        <div className="mt-8 space-y-10">
          {sections.map((section, i) => (
            <div key={section.heading}>
              <h2 className="text-xl font-bold text-foreground md:text-2xl">
                {i + 1}. {section.heading}
              </h2>
              {section.body.map((p, j) => (
                <p key={j} className="mt-3 leading-relaxed text-foreground-muted">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
