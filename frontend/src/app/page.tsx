import type { Metadata } from "next";
import { CinematicHero } from "@/sections/cinematic-hero";
import { ScrollStory } from "@/sections/scroll-story";
import { ServicesPreview } from "@/sections/services-preview";
import { SplitParallax } from "@/sections/split-parallax";
import { PortfolioExperience } from "@/sections/portfolio-experience";
import { CreatorNetworkExperience } from "@/sections/creator-network-experience";
import { Scroll3DExperience } from "@/sections/scroll-3d-experience";
import { CreatorCta } from "@/sections/creator-cta";
import { Founders } from "@/sections/founders";

export const metadata: Metadata = {
  title: "Home",
  description: "Premium culture-first media agency for brands and creators.",
};

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <ScrollStory />
      <ServicesPreview />
      <SplitParallax />
      <PortfolioExperience />
      <Scroll3DExperience />
      <CreatorNetworkExperience />
      <CreatorCta />
      <Founders />
    </>
  );
}
