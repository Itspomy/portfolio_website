import { cn } from "@/lib/utils";
import { ScrollReveal } from "./ScrollReveal";

/** Consistent eyebrow + title + subtitle heading block for sections. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <ScrollReveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-block rounded-full bg-secondary/10 px-4 py-1 text-sm font-semibold tracking-wide text-secondary">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-foreground-muted md:text-lg">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
