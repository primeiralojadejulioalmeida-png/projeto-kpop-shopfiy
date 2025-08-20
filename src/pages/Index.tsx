import AnimatedBackground from "@/components/AnimatedBackground";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProductSection from "@/components/ProductSection";
import SearchInterface from "@/components/SearchInterface";
import FloatingElements from "@/components/FloatingElements";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <FloatingElements />
      <Navigation />
      <HeroSection />
      <ProductSection />
      <SearchInterface />
      <Footer />
    </div>
  );
};

export default Index;
