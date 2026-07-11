import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaRegClock } from "react-icons/fa6";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/ui/Container";
import { BlogCard } from "@/components/common/BlogCard";
import { CTASection } from "@/components/sections/CTASection";
import { posts } from "@/data/blog";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHeader eyebrow={post.category} title={post.title} subtitle={post.excerpt} />

      <article className="py-14 md:py-20">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary"
          >
            <FaArrowLeft className="h-3 w-3" /> Back to blog
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-foreground-muted">
            <span className="font-medium text-foreground">{post.author}</span>
            <span>{formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1">
              <FaRegClock className="h-3 w-3" /> {post.readingTime}
            </span>
          </div>

          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-3xl border border-border shadow-soft">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground-muted">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </Container>
      </article>

      <section className="bg-surface-2 py-16 md:py-20">
        <Container>
          <h2 className="mb-8 text-2xl font-bold text-foreground">
            Keep reading
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
