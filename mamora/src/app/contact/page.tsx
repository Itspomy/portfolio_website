import type { Metadata } from "next";
import {
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaClock,
} from "react-icons/fa6";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mamora. Book a free consultation and let's build your growth plan together.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build your growth plan"
        subtitle="Tell us about your goals and we'll get back to you within one business day."
      />

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-5">
          <ScrollReveal direction="right" className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-foreground">Get in touch</h2>
            <p className="mt-2 text-foreground-muted">
              Prefer to reach out directly? We&apos;d love to hear from you.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <FaEnvelope className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-foreground-muted hover:text-secondary">
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <FaPhone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <a href={siteConfig.phoneHref} className="text-foreground-muted hover:text-secondary">
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <FaLocationDot className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">Office</p>
                  <p className="text-foreground-muted">{siteConfig.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <FaClock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">Business hours</p>
                  <ul className="text-foreground-muted">
                    {siteConfig.hours.map((h) => (
                      <li key={h.day}>
                        {h.day}: {h.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>

            <div className="mt-8">
              <p className="mb-3 font-semibold text-foreground">Follow us</p>
              <ul className="flex gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:border-secondary hover:bg-secondary hover:text-white"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" className="lg:col-span-3">
            <ContactForm />
          </ScrollReveal>
        </Container>
      </section>

      {/* Map placeholder */}
      <section className="pb-16 md:pb-24">
        <Container>
          <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-3xl border border-border bg-surface-2 md:h-96">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="relative flex flex-col items-center text-center">
              <FaLocationDot className="h-10 w-10 text-secondary" />
              <p className="mt-3 font-semibold text-foreground">{siteConfig.name} HQ</p>
              <p className="text-sm text-foreground-muted">{siteConfig.address}</p>
              <p className="mt-2 text-xs text-foreground-muted">
                (Google Maps embed placeholder)
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
