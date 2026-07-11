"use client";

import { motion } from "framer-motion";
import { FaArrowRight, FaStar } from "react-icons/fa6";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-28">
      {/* Animated background blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-secondary/20 blur-3xl animate-blob" />
        <div className="absolute right-10 top-40 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-blob [animation-delay:2s]" />
        <div className="absolute -left-10 bottom-0 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-blob [animation-delay:4s]" />
      </div>

      <Container>
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-foreground-muted shadow-sm"
          >
            <FaStar className="text-accent" />
            {siteConfig.slogan}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl md:text-7xl"
          >
            We turn attention into{" "}
            <span className="gradient-text">measurable growth</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-2xl text-base text-foreground-muted md:text-lg"
          >
            {siteConfig.name} is {siteConfig.tagline.toLowerCase()} — bridging the
            gap between businesses and their ideal customers through creative
            marketing, branding, social media, and web development.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href="/contact" size="lg">
              Start Growing Today
              <FaArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              See Our Work
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-foreground-muted"
          >
            <span>⭐ 4.9/5 average client rating</span>
            <span>🚀 3x average ROI uplift</span>
            <span>🤝 120+ brands served</span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
