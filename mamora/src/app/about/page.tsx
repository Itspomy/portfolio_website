import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CTASection } from "@/components/sections/CTASection";
import { coreValues, team, timeline } from "@/data/content";
import { siteConfig } from "@/lib/site";
import { FaBullseye, FaEye } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn the Mamora story — our mission, vision, core values, and the team behind your growth.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Mamora"
        title="Inspired by care, driven by excellence"
        subtitle={`${siteConfig.name} bridges the gap between businesses and their ideal customers through creative digital marketing, branding, social media, and web development.`}
      />

      {/* Story */}
      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="right">
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold text-secondary">
              Our story
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
              A growth partner built on genuine care
            </h2>
            <div className="mt-5 space-y-4 text-foreground-muted">
              <p>
                Mamora started in 2019 with a simple conviction: great marketing
                should be built on genuine care — for our clients and for the
                people they serve.
              </p>
              <p>
                What began as a small studio has grown into a full-service agency
                trusted by 120+ brands across three continents. We blend
                creativity, strategy, and technology to help small businesses,
                startups, and personal brands grow with confidence.
              </p>
              <p>
                Today, we&apos;re proud to be a dedicated growth partner — the
                team our clients call when they&apos;re ready to level up.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-soft">
              <Image
                src="/portfolio/lumen.svg"
                alt="The Mamora team at work"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface-2 py-16 md:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          <ScrollReveal className="rounded-2xl border border-border bg-surface p-8 shadow-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <FaBullseye className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-foreground">Our Mission</h3>
            <p className="mt-3 text-foreground-muted">
              To bridge the gap between businesses and their ideal customers
              through creative digital marketing, branding, social media
              management, and web development — delivering growth our clients can
              measure.
            </p>
          </ScrollReveal>
          <ScrollReveal
            delay={0.08}
            className="rounded-2xl border border-border bg-surface p-8 shadow-card"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white">
              <FaEye className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-foreground">Our Vision</h3>
            <p className="mt-3 text-foreground-muted">
              To be the most trusted growth partner for ambitious brands
              worldwide — known for work that is as caring and human as it is
              creative and effective.
            </p>
          </ScrollReveal>
        </Container>
      </section>

      {/* Core values */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Core values"
            title="What we stand for"
            subtitle="The principles that guide every project, partnership, and pixel."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, i) => (
              <ScrollReveal
                key={value.title}
                delay={i * 0.05}
                className="rounded-2xl border border-border bg-surface p-6 shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-muted">
                  {value.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="bg-surface-2 py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our journey"
            title="Milestones along the way"
          />
          <ol className="relative mt-12 max-w-3xl space-y-8 border-l-2 border-border pl-8 md:mx-auto">
            {timeline.map((m, i) => (
              <ScrollReveal key={m.year} as="li" delay={i * 0.05} className="relative">
                <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full bg-secondary ring-4 ring-surface-2" />
                <span className="text-sm font-bold text-secondary">{m.year}</span>
                <h3 className="mt-1 text-lg font-bold text-foreground">{m.title}</h3>
                <p className="mt-1 text-foreground-muted">{m.description}</p>
              </ScrollReveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Meet the team"
            title="The people behind your growth"
            subtitle="A senior, multidisciplinary team that treats your brand like our own."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <ScrollReveal
                key={member.name}
                delay={i * 0.06}
                className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-foreground">{member.name}</h3>
                  <p className="text-sm font-medium text-secondary">{member.role}</p>
                  <p className="mt-2 text-sm text-foreground-muted">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
