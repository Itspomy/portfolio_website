import type { IconType } from "react-icons";
import {
  FaHeart,
  FaLightbulb,
  FaHandshake,
  FaRocket,
  FaShieldHalved,
  FaChartLine,
  FaClock,
  FaUsers,
  FaAward,
  FaFaceSmile,
} from "react-icons/fa6";

/* ---------------- Why choose Mamora ---------------- */
export type Feature = { title: string; description: string; icon: IconType };

export const whyChoose: Feature[] = [
  {
    title: "Growth-Obsessed",
    description:
      "Every decision is tied to a metric that moves your business forward — not vanity numbers.",
    icon: FaChartLine,
  },
  {
    title: "Dedicated Partner",
    description:
      "You get a hands-on team that treats your brand like our own, with real people who care.",
    icon: FaHandshake,
  },
  {
    title: "Transparent & Reliable",
    description:
      "Clear reporting, honest timelines, and no jargon — you always know exactly where things stand.",
    icon: FaShieldHalved,
  },
  {
    title: "Fast & Modern",
    description:
      "We ship quickly with modern tools and design that feels premium on every device.",
    icon: FaRocket,
  },
];

/* ---------------- Stats ---------------- */
export type Stat = { label: string; value: number; suffix?: string; icon: IconType };

export const stats: Stat[] = [
  { label: "Projects Delivered", value: 240, suffix: "+", icon: FaAward },
  { label: "Happy Clients", value: 120, suffix: "+", icon: FaFaceSmile },
  { label: "Avg. ROI Uplift", value: 3, suffix: "x", icon: FaChartLine },
  { label: "Team Experts", value: 18, suffix: "", icon: FaUsers },
];

/* ---------------- Core values ---------------- */
export const coreValues: Feature[] = [
  {
    title: "Care First",
    description:
      "We lead with empathy for our clients and their customers in everything we create.",
    icon: FaHeart,
  },
  {
    title: "Creativity",
    description:
      "We chase bold, original ideas that help brands stand out in crowded markets.",
    icon: FaLightbulb,
  },
  {
    title: "Excellence",
    description:
      "We hold our work to award-winning standards, sweating every pixel and word.",
    icon: FaAward,
  },
  {
    title: "Partnership",
    description:
      "We win when you win, so we build long-term relationships, not transactions.",
    icon: FaHandshake,
  },
  {
    title: "Momentum",
    description:
      "We value speed and consistency, delivering results you can feel every month.",
    icon: FaRocket,
  },
  {
    title: "Ownership",
    description:
      "We take full responsibility for outcomes and always do what we say we will.",
    icon: FaClock,
  },
];

/* ---------------- Company timeline ---------------- */
export type Milestone = { year: string; title: string; description: string };

export const timeline: Milestone[] = [
  {
    year: "2019",
    title: "Mamora is born",
    description:
      "Founded with a simple belief: great marketing should be built on genuine care.",
  },
  {
    year: "2021",
    title: "First 50 clients",
    description:
      "We crossed 50 partners across retail, tech, and hospitality brands.",
  },
  {
    year: "2023",
    title: "Full-service studio",
    description:
      "Expanded into branding, web development, video, and photography under one roof.",
  },
  {
    year: "2025",
    title: "Award-winning work",
    description:
      "Recognized for design and performance campaigns with 3x average ROI uplift.",
  },
  {
    year: "2026",
    title: "Growth partner to 120+ brands",
    description:
      "Trusted by startups and established businesses across three continents.",
  },
];

/* ---------------- Team ---------------- */
export type Member = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

export const team: Member[] = [
  {
    name: "Amara Okafor",
    role: "Founder & CEO",
    image: "/team/founder.svg",
    bio: "15+ years building brands that people love and businesses that scale.",
  },
  {
    name: "Liam Chen",
    role: "Creative Director",
    image: "/team/creative.svg",
    bio: "Design leader obsessed with craft, clarity, and award-worthy detail.",
  },
  {
    name: "Sofia Reyes",
    role: "Head of Strategy",
    image: "/team/strategy.svg",
    bio: "Turns data into roadmaps that consistently outperform expectations.",
  },
  {
    name: "Noah Bekele",
    role: "Growth Lead",
    image: "/team/growth.svg",
    bio: "Performance marketer focused on profitable, compounding growth.",
  },
];
