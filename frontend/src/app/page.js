import Hero from "@/sections/HomePage/Hero";
import ToolsGrid from "@/sections/HomePage/ToolsGrid";
import Features from "@/sections/HomePage/Features";
import HowItWorks from "@/sections/HomePage/HowItWorks";
import FaqPreview from "@/sections/HomePage/FaqPreview";
import CtaBanner from "@/sections/HomePage/CtaBanner";
import SEO from "@/components/SEO";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Free Online Image Converter – JPG, PNG, WebP & More | ConvertGalaxy",
  description:
    "Convert JPG, PNG, WebP, HEIC and PDF images online for free. Fast browser-based tools with no signup required. 13 image tools in one place.",
  canonicalPath: "",
  keywords: [
    "free image converter",
    "online image converter",
    "image format converter",
    "convert images online",
    "jpg png webp converter",
  ],
});

export default function HomePage() {
  return (
    <>
      <SEO type="homepage" />
      <Hero />
      <ToolsGrid />
      <div className="cv-auto-section">
        <Features />
      </div>
      <div className="cv-auto-section">
        <HowItWorks />
      </div>
      <div className="cv-auto-section">
        <FaqPreview />
      </div>
      <div className="cv-auto-section">
        <CtaBanner />
      </div>
    </>
  );
}
