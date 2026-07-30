import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/landing/Hero";
import FeatureCards from "@/components/landing/FeatureCards";
import HowItWorks from "@/components/landing/HowItWorks";
import AIFeatures from "@/components/landing/AIFeatures";
import Pricing from "@/components/landing/Pricing";

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />

      <Hero />

      <FeatureCards />

      <HowItWorks />

      <AIFeatures />

      <Pricing />
    </main>
  );
}