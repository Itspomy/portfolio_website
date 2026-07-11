export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Mamora feels like an extension of our own team. They rebuilt our brand and our revenue followed — 68% growth in one quarter.",
    name: "Sara Alemu",
    role: "Founder, Aurora Skincare",
    avatar: "/avatars/sara.svg",
  },
  {
    quote:
      "The new site is blazing fast and our trial sign-ups more than doubled. Genuinely the most reliable partner we've worked with.",
    name: "Daniel Kim",
    role: "CEO, Nimbus",
    avatar: "/avatars/daniel.svg",
  },
  {
    quote:
      "Our social media finally has a voice. Engagement is up nearly 5x and customers mention our posts in-store.",
    name: "Mena Tesfaye",
    role: "Owner, Verde Coffee",
    avatar: "/avatars/mena.svg",
  },
  {
    quote:
      "They cut our cost per lead in half while improving quality. Data-driven, creative, and a pleasure to work with.",
    name: "Jon Baker",
    role: "Director, Pulse Fitness",
    avatar: "/avatars/jon.svg",
  },
];
