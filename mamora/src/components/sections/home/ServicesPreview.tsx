import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/common/ServiceCard";
import { services } from "@/data/services";

export function ServicesPreview() {
  const featured = services.slice(0, 6);
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Full-service growth, under one roof"
          subtitle="From strategy to execution, we cover every channel your brand needs to stand out and scale."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, i) => (
            <ScrollReveal key={service.slug} delay={i * 0.06}>
              <ServiceCard service={service} />
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/services" variant="outline">
            Explore all services
          </Button>
        </div>
      </Container>
    </section>
  );
}
