import { Hero } from "@/components/sections/home/Hero";
import { ServicesPreview } from "@/components/sections/home/ServicesPreview";
import { WhyChoose } from "@/components/sections/home/WhyChoose";
import { Stats } from "@/components/sections/home/Stats";
import { PortfolioPreview } from "@/components/sections/home/PortfolioPreview";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { BlogPreview } from "@/components/sections/home/BlogPreview";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChoose />
      <Stats />
      <PortfolioPreview />
      <Testimonials />
      <BlogPreview />
      <CTASection />
    </>
  );
}
