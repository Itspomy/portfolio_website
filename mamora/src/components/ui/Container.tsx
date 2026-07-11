import { cn } from "@/lib/utils";

/** Centered, width-constrained page container. */
export function Container({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-7xl container-px", className)}>
      {children}
    </Tag>
  );
}
