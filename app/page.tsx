import ParticleCanvas from "@/components/ParticleCanvas";
import Nav from "@/components/Nav";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TechMarquee from "@/components/TechMarquee";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ParticleCanvas />
      <main className="relative z-10 min-h-screen">
        <Nav />
        <HeroSection />
        <AboutSection />
        <TechMarquee />
        <ServicesSection />
        <PortfolioSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
