import type { IconType } from "react-icons";
import {
  FaHashtag,
  FaPenNib,
  FaPalette,
  FaCode,
  FaMagnifyingGlassChart,
  FaFeather,
  FaBullhorn,
  FaVideo,
  FaCamera,
  FaChessKnight,
} from "react-icons/fa6";

export type Service = {
  slug: string;
  title: string;
  icon: IconType;
  description: string;
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: "social-media-management",
    title: "Social Media Management",
    icon: FaHashtag,
    description:
      "End-to-end management of your social channels — from content calendars to community engagement — that turns followers into customers.",
    benefits: [
      "Consistent, on-brand posting",
      "Community & DM management",
      "Monthly performance reports",
    ],
  },
  {
    slug: "branding",
    title: "Branding",
    icon: FaPenNib,
    description:
      "Distinctive brand identities that make you unforgettable, built on research, strategy, and beautiful visual systems.",
    benefits: [
      "Logo & visual identity",
      "Brand voice & guidelines",
      "Positioning & messaging",
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    icon: FaPalette,
    description:
      "Scroll-stopping creative for every touchpoint — social, print, and digital — designed to convert attention into action.",
    benefits: [
      "Social & ad creative",
      "Print & packaging",
      "Presentation & pitch decks",
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    icon: FaCode,
    description:
      "Fast, responsive, accessible websites engineered to rank, load instantly, and turn visitors into leads.",
    benefits: [
      "Mobile-first & responsive",
      "SEO-ready & lightning fast",
      "CMS & e-commerce ready",
    ],
  },
  {
    slug: "seo",
    title: "SEO",
    icon: FaMagnifyingGlassChart,
    description:
      "Data-driven search optimization that grows qualified organic traffic and compounds your results month over month.",
    benefits: [
      "Technical & on-page SEO",
      "Keyword & content strategy",
      "Authority link building",
    ],
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    icon: FaFeather,
    description:
      "Story-first content — words, visuals, and campaigns — that builds trust and keeps your audience coming back.",
    benefits: [
      "Editorial & content calendars",
      "Copywriting & blogs",
      "Email & newsletter content",
    ],
  },
  {
    slug: "digital-advertising",
    title: "Digital Advertising",
    icon: FaBullhorn,
    description:
      "Performance ad campaigns across Meta, Google, and TikTok that maximize ROAS and scale profitably.",
    benefits: [
      "Paid social & search",
      "Audience & funnel strategy",
      "Continuous A/B testing",
    ],
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    icon: FaVideo,
    description:
      "Short and long-form video edited to hook, hold, and convert across Reels, TikTok, YouTube, and ads.",
    benefits: [
      "Reels, Shorts & TikToks",
      "Motion graphics & captions",
      "Ad & explainer videos",
    ],
  },
  {
    slug: "photography",
    title: "Photography",
    icon: FaCamera,
    description:
      "Professional product, brand, and lifestyle photography that elevates how your business is perceived.",
    benefits: [
      "Product & e-commerce shoots",
      "Brand & lifestyle imagery",
      "Retouching & delivery",
    ],
  },
  {
    slug: "marketing-strategy",
    title: "Marketing Strategy",
    icon: FaChessKnight,
    description:
      "A clear, measurable roadmap that aligns every channel with your business goals and growth targets.",
    benefits: [
      "Market & competitor research",
      "Channel & budget planning",
      "KPIs & growth roadmap",
    ],
  },
];
