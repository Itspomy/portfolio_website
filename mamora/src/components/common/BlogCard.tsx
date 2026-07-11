import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaRegClock } from "react-icons/fa6";
import type { BlogPost } from "@/data/blog";
import { formatDate } from "@/lib/format";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-foreground-muted">
          <span>{formatDate(post.date)}</span>
          <span className="inline-flex items-center gap-1">
            <FaRegClock className="h-3 w-3" /> {post.readingTime}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-bold text-foreground">
          <Link href={`/blog/${post.slug}`} className="hover:text-secondary">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm text-foreground-muted">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-secondary"
        >
          Read article
          <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
