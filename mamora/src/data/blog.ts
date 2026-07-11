export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  image: string;
  featured?: boolean;
  content: string[];
};

export const blogCategories = [
  "All",
  "SEO",
  "Branding",
  "Social Media",
  "Advertising",
  "Content",
  "Web Development",
] as const;

export const posts: BlogPost[] = [
  {
    slug: "seo-trends-2026",
    title: "SEO Trends That Will Define 2026",
    excerpt:
      "From AI-driven search to entity SEO, here's how to stay visible when the rules keep changing.",
    category: "SEO",
    author: "Sofia Reyes",
    date: "2026-01-14",
    readingTime: "6 min read",
    image: "/blog/seo-2026.svg",
    featured: true,
    content: [
      "Search is changing faster than ever. AI overviews, zero-click results, and entity-based ranking are reshaping how brands earn visibility.",
      "The winners in 2026 will focus on topical authority — owning a subject end to end — rather than chasing isolated keywords.",
      "Technical fundamentals still matter: fast pages, clean structured data, and a crawlable architecture remain non-negotiable.",
      "Our advice: build genuinely helpful content, structure it for machines and humans alike, and measure business outcomes, not just rankings.",
    ],
  },
  {
    slug: "building-a-brand-story",
    title: "Building a Brand Story People Remember",
    excerpt:
      "A practical framework for turning your mission into a narrative that sells.",
    category: "Branding",
    author: "Liam Chen",
    date: "2025-12-02",
    readingTime: "5 min read",
    image: "/blog/brand-story.svg",
    featured: true,
    content: [
      "Great brands aren't built on logos — they're built on stories that make people feel something.",
      "Start with the customer as the hero and position your brand as the guide that helps them win.",
      "Consistency is everything: the same voice, values, and visual language across every touchpoint compounds trust.",
      "Document it. A simple brand narrative doc keeps your whole team — and every agency partner — aligned.",
    ],
  },
  {
    slug: "30-day-social-calendar",
    title: "The 30-Day Social Media Calendar",
    excerpt:
      "Never stare at a blank content calendar again with this repeatable system.",
    category: "Social Media",
    author: "Amara Okafor",
    date: "2025-11-18",
    readingTime: "4 min read",
    image: "/blog/social-calendar.svg",
    content: [
      "Consistency beats intensity on social. A simple, repeatable calendar removes the guesswork.",
      "Use content pillars — educate, entertain, inspire, and promote — and rotate through them each week.",
      "Batch your creation. Filming and designing in blocks keeps quality high and stress low.",
      "Review monthly: double down on what performs and quietly retire what doesn't.",
    ],
  },
  {
    slug: "smarter-ad-budgets",
    title: "Smarter Ad Budgets: Spend Less, Earn More",
    excerpt:
      "How to structure paid campaigns for profitable, scalable growth.",
    category: "Advertising",
    author: "Noah Bekele",
    date: "2025-10-27",
    readingTime: "7 min read",
    image: "/blog/ad-budget.svg",
    content: [
      "The biggest ad budget rarely wins — the smartest structure does.",
      "Separate prospecting from retargeting so you can read performance clearly and scale what works.",
      "Give the algorithm room to learn before you judge results, and test creative relentlessly.",
      "Tie every dollar to a downstream metric: not just clicks, but revenue and lifetime value.",
    ],
  },
  {
    slug: "your-content-engine",
    title: "Building Your Content Engine",
    excerpt:
      "Turn one idea into a month of content across every channel.",
    category: "Content",
    author: "Sofia Reyes",
    date: "2025-09-30",
    readingTime: "5 min read",
    image: "/blog/content-engine.svg",
    content: [
      "The most efficient teams create once and repurpose everywhere.",
      "Start with a pillar piece — a video, guide, or webinar — then slice it into posts, clips, and emails.",
      "A repeatable workflow beats bursts of inspiration every time.",
      "Measure which formats drive action and let the data shape your next pillar.",
    ],
  },
  {
    slug: "web-speed-equals-revenue",
    title: "Web Speed = Revenue",
    excerpt:
      "Why a faster website is one of the highest-ROI investments you can make.",
    category: "Web Development",
    author: "Liam Chen",
    date: "2025-09-08",
    readingTime: "6 min read",
    image: "/blog/web-speed.svg",
    content: [
      "Every second of load time can cost you conversions — speed is a growth lever, not a nice-to-have.",
      "Optimize images, lazy-load below-the-fold content, and ship less JavaScript.",
      "Core Web Vitals influence both rankings and how trustworthy your brand feels.",
      "We build every Mamora site to score 90+ on performance out of the box.",
    ],
  },
];
