import Link from "next/link";
import Image from "next/image";
import { FaEnvelope, FaPhone, FaLocationDot } from "react-icons/fa6";
import { footerNav, siteConfig, socials } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface-2">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Image
              src="/logo.svg"
              alt={`${siteConfig.name} logo`}
              width={160}
              height={36}
              className="h-9 w-auto dark:hidden"
            />
            <Image
              src="/logo-mono.svg"
              alt={`${siteConfig.name} logo`}
              width={160}
              height={36}
              className="hidden h-9 w-auto dark:block"
            />
            <p className="mt-4 max-w-sm text-sm text-foreground-muted">
              {siteConfig.slogan} We help brands grow through creative marketing,
              branding, and web development.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-foreground-muted">
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-secondary" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-secondary">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-secondary" />
                <a href={siteConfig.phoneHref} className="hover:text-secondary">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaLocationDot className="text-secondary" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>

          {footerNav.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground-muted transition-colors hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-foreground-muted">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex items-center gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:border-secondary hover:bg-secondary hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
