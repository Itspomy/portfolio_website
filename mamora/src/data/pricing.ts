export type Plan = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  featured: boolean;
  features: string[];
  cta: string;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    price: "$990",
    cadence: "/month",
    description: "For personal brands and new businesses finding their footing.",
    featured: false,
    cta: "Start with Starter",
    features: [
      "Social media management (2 channels)",
      "8 content pieces / month",
      "Basic brand guidelines",
      "Monthly performance report",
      "Email support",
    ],
  },
  {
    name: "Professional",
    price: "$2,490",
    cadence: "/month",
    description: "For growing businesses ready to scale across channels.",
    featured: true,
    cta: "Choose Professional",
    features: [
      "Social media management (4 channels)",
      "20 content pieces / month",
      "SEO & content strategy",
      "Paid ad management (up to $10k spend)",
      "Website maintenance",
      "Bi-weekly strategy calls",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    description: "For established brands that want a full growth partner.",
    featured: false,
    cta: "Talk to Sales",
    features: [
      "Unlimited channels & content",
      "Dedicated account team",
      "Full-funnel advertising",
      "Custom web & app development",
      "Video & photography production",
      "Quarterly growth roadmap",
      "24/7 priority support",
    ],
  },
];
