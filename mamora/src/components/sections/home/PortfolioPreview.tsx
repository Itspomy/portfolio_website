import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/common/ProjectCard";
import { projects } from "@/data/portfolio";

export function PortfolioPreview() {
  const featured = projects.slice(0, 3);
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our work"
          title="Results we're proud of"
          subtitle="A snapshot of brands we've helped grow across industries and channels."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/portfolio" variant="outline">
            View full portfolio
          </Button>
        </div>
      </Container>
    </section>
  );
}
