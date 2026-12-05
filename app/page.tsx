import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import MotionProvider from "@/components/common/MotionProvider";
import ScrollProgressBar from "@/components/common/ScrollProgressBar";
import AboutSection from "@/components/sections/AboutSection";
import ArenaImageSection from "@/components/sections/ArenaImageSection";
import ContactSection from "@/components/sections/ContactSection";
import FaqSection from "@/components/sections/FaqSection";
import GallerySection from "@/components/sections/GallerySection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import Testimonials from "@/components/sections/Testimonials";
import GameNightSection from "@/components/sections/GameNightSection";
import data from "@/data/template.json";

export default function Home() {
  return (
    <MotionProvider>
      <ScrollProgressBar />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <GameNightSection />
        <GallerySection />
        <Testimonials />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionProvider>
  );
}
