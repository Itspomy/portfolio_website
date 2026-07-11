export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  tags: string[];
};

export const portfolioCategories = [
  "All",
  "Branding",
  "Web Development",
  "Social Media",
  "SEO",
  "Digital Advertising",
  "Graphic Design",
] as const;

export const projects: Project[] = [
  {
    slug: "aurora-skincare",
    title: "Aurora Skincare Rebrand",
    client: "Aurora Skincare",
    category: "Branding",
    image: "/portfolio/aurora.svg",
    summary:
      "A complete rebrand for a clean-beauty startup entering a crowded market.",
    challenge:
      "Aurora had a great product but a dated identity that failed to communicate its premium, science-backed positioning.",
    solution:
      "We rebuilt the brand from the ground up — new logo, palette, packaging system, and voice — anchored in warmth and credibility.",
    results: [
      { label: "Sales uplift", value: "+68%" },
      { label: "Repeat customers", value: "+41%" },
      { label: "Launch timeline", value: "6 weeks" },
    ],
    tags: ["Brand Identity", "Packaging", "Guidelines"],
  },
  {
    slug: "nimbus-saas",
    title: "Nimbus SaaS Launch",
    client: "Nimbus",
    category: "Web Development",
    image: "/portfolio/nimbus.svg",
    summary:
      "A high-converting marketing site for a B2B SaaS product launch.",
    challenge:
      "Nimbus needed a fast, credible site to convert enterprise trials ahead of a major launch.",
    solution:
      "We designed and built a performance-first Next.js site with clear messaging, interactive demos, and airtight SEO.",
    results: [
      { label: "Trial sign-ups", value: "+123%" },
      { label: "Lighthouse score", value: "99/100" },
      { label: "Bounce rate", value: "-34%" },
    ],
    tags: ["Next.js", "SEO", "CRO"],
  },
  {
    slug: "verde-coffee",
    title: "Verde Coffee Social",
    client: "Verde Coffee",
    category: "Social Media",
    image: "/portfolio/verde.svg",
    summary:
      "Social-first content that grew a local coffee brand into a regional favorite.",
    challenge:
      "Verde struggled with inconsistent posting and low engagement across channels.",
    solution:
      "We built a content engine — reels, UGC, and community management — with a distinct, warm visual style.",
    results: [
      { label: "Followers", value: "+210%" },
      { label: "Engagement", value: "+4.8x" },
      { label: "Foot traffic", value: "+27%" },
    ],
    tags: ["Reels", "Community", "UGC"],
  },
  {
    slug: "pulse-fitness",
    title: "Pulse Fitness Campaign",
    client: "Pulse Fitness",
    category: "Digital Advertising",
    image: "/portfolio/pulse.svg",
    summary:
      "A paid acquisition campaign that filled memberships at a lower cost.",
    challenge:
      "High cost-per-lead and low-quality sign-ups were draining Pulse's ad budget.",
    solution:
      "We restructured funnels, refreshed creative, and layered retargeting to drive qualified memberships.",
    results: [
      { label: "Cost per lead", value: "-52%" },
      { label: "New members", value: "+310" },
      { label: "ROAS", value: "5.2x" },
    ],
    tags: ["Meta Ads", "Funnels", "Retargeting"],
  },
  {
    slug: "lumen-studio",
    title: "Lumen Studio Identity",
    client: "Lumen Studio",
    category: "Graphic Design",
    image: "/portfolio/lumen.svg",
    summary:
      "A bold visual identity system for a creative photography studio.",
    challenge:
      "Lumen needed cohesive creative assets to look premium across every platform.",
    solution:
      "We delivered a flexible design system spanning social, print, and pitch materials.",
    results: [
      { label: "Inbound leads", value: "+58%" },
      { label: "Brand recall", value: "+2.3x" },
      { label: "Assets shipped", value: "120+" },
    ],
    tags: ["Design System", "Social", "Print"],
  },
  {
    slug: "harvest-foods",
    title: "Harvest Foods SEO",
    client: "Harvest Foods",
    category: "SEO",
    image: "/portfolio/harvest.svg",
    summary:
      "An organic growth program that tripled qualified search traffic.",
    challenge:
      "Harvest relied entirely on paid channels and had almost no organic visibility.",
    solution:
      "We executed technical fixes, a content strategy, and authority building over six months.",
    results: [
      { label: "Organic traffic", value: "+204%" },
      { label: "Keywords in top 3", value: "+180" },
      { label: "Revenue from SEO", value: "+92%" },
    ],
    tags: ["Technical SEO", "Content", "Links"],
  },
];
