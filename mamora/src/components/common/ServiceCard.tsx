import Link from "next/link";
import { FaArrowRight, FaCheck } from "react-icons/fa6";
import type { Service } from "@/data/services";

export function ServiceCard({
  service,
  showBenefits = false,
}: {
  service: Service;
  showBenefits?: boolean;
}) {
  const Icon = service.icon;
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-secondary/40 hover:shadow-soft">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-bold text-foreground">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
        {service.description}
      </p>

      {showBenefits && (
        <ul className="mt-4 space-y-2">
          {service.benefits.map((b) => (
            <li
              key={b}
              className="flex items-start gap-2 text-sm text-foreground-muted"
            >
              <FaCheck className="mt-1 h-3 w-3 flex-none text-secondary" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/contact"
        className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-secondary transition-colors hover:text-primary"
      >
        Get started
        <FaArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
