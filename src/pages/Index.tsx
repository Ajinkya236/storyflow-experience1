import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import Footer from "@/components/Footer";
import { features } from "@/data/features";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      {features.map((feature, index) => (
        <FeatureSection
          key={index}
          index={index}
          title={feature.title}
          description={feature.description}
          impact={feature.impact}
          audience={feature.audience}
          image={feature.image}
          accentColor={feature.accentColor}
        />
      ))}
      <Footer />
    </div>
  );
};

export default Index;
