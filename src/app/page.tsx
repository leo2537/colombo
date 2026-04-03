import { Header } from "@/components/Header";
import { HeroSlider } from "@/components/HeroSlider";
import { ColombosWelt } from "@/components/ColombosWelt";
import { StatsSection } from "@/components/StatsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { NewsSection } from "@/components/NewsSection";
import { InstagramSection } from "@/components/InstagramSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
        <ColombosWelt />
        <StatsSection />
        <ServicesSection />
        <ProjectsSection />
        <NewsSection />
        <InstagramSection />
        <NewsletterSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
