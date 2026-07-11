import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaCheck } from "react-icons/fa6";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CTASection } from "@/components/sections/CTASection";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: { images: [{ url: project.image }] },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        subtitle={project.summary}
      />

      <section className="py-14 md:py-20">
        <Container>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary"
          >
            <FaArrowLeft className="h-3 w-3" /> Back to portfolio
          </Link>

          <ScrollReveal className="mt-6 overflow-hidden rounded-3xl border border-border shadow-soft">
            <div className="relative aspect-[16/9]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Results */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {project.results.map((r, i) => (
              <ScrollReveal
                key={r.label}
                delay={i * 0.06}
                className="rounded-2xl border border-border bg-surface p-6 text-center shadow-card"
              >
                <p className="text-3xl font-extrabold gradient-text md:text-4xl">
                  {r.value}
                </p>
                <p className="mt-1 text-sm text-foreground-muted">{r.label}</p>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-foreground">The challenge</h2>
              <p className="mt-3 text-foreground-muted">{project.challenge}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <h2 className="text-2xl font-bold text-foreground">Our solution</h2>
              <p className="mt-3 text-foreground-muted">{project.solution}</p>
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-foreground">
                <FaCheck className="text-secondary" /> Client: {project.client}
              </p>
            </ScrollReveal>
          </div>

          {/* Before / after */}
          <div className="mt-14">
            <h2 className="text-center text-2xl font-bold text-foreground">
              Before &amp; after
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {[
                { label: "Before", src: "/beforeafter/before.svg" },
                { label: "After", src: "/beforeafter/after.svg" },
              ].map((img, i) => (
                <ScrollReveal
                  key={img.label}
                  delay={i * 0.08}
                  className="overflow-hidden rounded-2xl border border-border shadow-card"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={img.src}
                      alt={`${project.title} ${img.label}`}
                      fill
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
