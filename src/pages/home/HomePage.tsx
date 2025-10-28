import Header from "@/app/layout/Header";
import Footer from "@/app/layout/Footer";
import {
  CasesSection,
  ContactSection,
  HeroSection,
  ProcessSection,
  ServicesSection,
} from "@/features/marketing/sections";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <CasesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
