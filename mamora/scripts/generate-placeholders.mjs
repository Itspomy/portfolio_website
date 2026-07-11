// Generates lightweight branded SVG placeholder images into /public.
// Run with: node scripts/generate-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, "..", "public");

const PRIMARY = "#1E3A8A";
const SECONDARY = "#2563EB";
const ACCENT = "#F59E0B";

function ensure(dir) {
  mkdirSync(dir, { recursive: true });
}

function esc(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function cover({ w = 1200, h = 800, label = "", from = PRIMARY, to = SECONDARY, tag = "" }) {
  const id = Math.random().toString(36).slice(2, 8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="r${id}" cx="0.8" cy="0.15" r="0.9">
      <stop offset="0" stop-color="${ACCENT}" stop-opacity="0.55"/>
      <stop offset="0.6" stop-color="${ACCENT}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g${id})"/>
  <rect width="${w}" height="${h}" fill="url(#r${id})"/>
  <g fill="#ffffff" opacity="0.08">
    <circle cx="${w * 0.15}" cy="${h * 0.8}" r="${h * 0.28}"/>
    <circle cx="${w * 0.72}" cy="${h * 0.28}" r="${h * 0.18}"/>
  </g>
  ${tag ? `<text x="48" y="${h - 96}" font-family="Poppins,Arial,sans-serif" font-size="22" letter-spacing="3" fill="#F59E0B" font-weight="700">${esc(tag.toUpperCase())}</text>` : ""}
  <text x="48" y="${h - 52}" font-family="Poppins,Arial,sans-serif" font-size="${Math.round(w / 22)}" fill="#ffffff" font-weight="700">${esc(label)}</text>
</svg>`;
}

function avatar({ initials = "M", from = SECONDARY, to = PRIMARY }) {
  const id = Math.random().toString(36).slice(2, 8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="Avatar ${esc(initials)}">
  <defs><linearGradient id="a${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
  <rect width="200" height="200" rx="100" fill="url(#a${id})"/>
  <text x="100" y="100" dy="0.36em" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-size="82" fill="#ffffff" font-weight="700">${esc(initials)}</text>
</svg>`;
}

function logo({ mono = false } = {}) {
  const mark = mono ? "#ffffff" : SECONDARY;
  const accent = mono ? "#ffffff" : ACCENT;
  const text = mono ? "#ffffff" : PRIMARY;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="40" viewBox="0 0 180 40" role="img" aria-label="Mamora logo">
  <g>
    <circle cx="20" cy="20" r="16" fill="${mark}"/>
    <circle cx="26" cy="14" r="6" fill="${accent}"/>
  </g>
  <text x="46" y="20" dy="0.35em" font-family="Poppins,Arial,sans-serif" font-size="22" font-weight="700" fill="${text}">Mamora</text>
</svg>`;
}

ensure(join(PUBLIC, "portfolio"));
ensure(join(PUBLIC, "blog"));
ensure(join(PUBLIC, "team"));
ensure(join(PUBLIC, "avatars"));
ensure(join(PUBLIC, "beforeafter"));

// Logos + OG
writeFileSync(join(PUBLIC, "logo.svg"), logo());
writeFileSync(join(PUBLIC, "logo-mono.svg"), logo({ mono: true }));
writeFileSync(
  join(PUBLIC, "og-image.svg"),
  cover({ w: 1200, h: 630, label: "Mamora — Your Dedicated Growth Partner", tag: "Digital Marketing" })
);

// Portfolio covers
const portfolio = [
  ["portfolio/aurora.svg", "Aurora Skincare Rebrand", "Branding"],
  ["portfolio/nimbus.svg", "Nimbus SaaS Launch", "Web Development"],
  ["portfolio/verde.svg", "Verde Coffee Social", "Social Media"],
  ["portfolio/pulse.svg", "Pulse Fitness Campaign", "Digital Advertising"],
  ["portfolio/lumen.svg", "Lumen Studio Identity", "Graphic Design"],
  ["portfolio/harvest.svg", "Harvest Foods SEO", "SEO"],
];
for (const [file, label, tag] of portfolio) {
  writeFileSync(join(PUBLIC, file), cover({ label, tag }));
}

// Before / after
writeFileSync(join(PUBLIC, "beforeafter/before.svg"), cover({ w: 800, h: 600, label: "Before", from: "#334155", to: "#0f172a", tag: "Baseline" }));
writeFileSync(join(PUBLIC, "beforeafter/after.svg"), cover({ w: 800, h: 600, label: "After", from: PRIMARY, to: SECONDARY, tag: "Optimised" }));

// Blog covers
const blog = [
  ["blog/seo-2026.svg", "SEO Trends for 2026", "SEO"],
  ["blog/brand-story.svg", "Building a Brand Story", "Branding"],
  ["blog/social-calendar.svg", "The 30-Day Social Calendar", "Social Media"],
  ["blog/ad-budget.svg", "Smarter Ad Budgets", "Advertising"],
  ["blog/content-engine.svg", "Your Content Engine", "Content"],
  ["blog/web-speed.svg", "Web Speed = Revenue", "Web Development"],
];
for (const [file, label, tag] of blog) {
  writeFileSync(join(PUBLIC, file), cover({ label, tag }));
}

// Team
const team = [
  ["team/founder.svg", "Founder & CEO"],
  ["team/creative.svg", "Creative Director"],
  ["team/strategy.svg", "Head of Strategy"],
  ["team/growth.svg", "Growth Lead"],
];
for (const [file, label] of team) {
  writeFileSync(join(PUBLIC, file), cover({ w: 800, h: 900, label, from: PRIMARY, to: SECONDARY }));
}

// Testimonial avatars
const avatars = [
  ["avatars/sara.svg", "SA"],
  ["avatars/daniel.svg", "DK"],
  ["avatars/mena.svg", "MT"],
  ["avatars/jon.svg", "JB"],
];
for (const [file, initials] of avatars) {
  writeFileSync(join(PUBLIC, file), avatar({ initials }));
}

console.log("Placeholder images generated.");
