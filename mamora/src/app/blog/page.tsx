import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BlogListing } from "@/components/sections/BlogListing";
import { posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Marketing insights, trends, and playbooks from the Mamora team — SEO, branding, social media, advertising, and more.",
};

export default function BlogPage() {
  const featured = posts.filter((p) => p.featured).slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Insights to grow your brand"
        subtitle="Practical strategies and trends from the people who live and breathe growth."
      />

      {featured.length > 0 && (
        <section className="py-14 md:py-16">
          <Container>
            <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-foreground-muted">
              Featured articles
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {featured.map((post, i) => (
                <ScrollReveal key={post.slug} delay={i * 0.08}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl border border-border p-8 shadow-card"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                    <div className="relative">
                      <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
                        {post.category}
                      </span>
                      <h3 className="mt-3 text-2xl font-bold text-white">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/85">{post.excerpt}</p>
                      <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-white">
                        Read article
                        <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="pb-16 md:pb-24">
        <Container>
          <BlogListing />
        </Container>
      </section>
    </>
  );
}
