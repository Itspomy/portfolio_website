import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { BlogCard } from "@/components/common/BlogCard";
import { posts } from "@/data/blog";

export function BlogPreview() {
  const latest = posts.slice(0, 3);
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="From the blog"
          title="Insights to grow your brand"
          subtitle="Practical marketing strategies, trends, and playbooks from our team."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post, i) => (
            <ScrollReveal key={post.slug} delay={i * 0.06}>
              <BlogCard post={post} />
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/blog" variant="outline">
            Read the blog
          </Button>
        </div>
      </Container>
    </section>
  );
}
