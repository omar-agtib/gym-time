import { FloatingButton } from "../components/FloatingButton";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { ScrollProgress } from "../components/ScrollProgress";
import { About } from "../components/sections/About";
import { Contact } from "../components/sections/Contact";
import { CTABanner } from "../components/sections/CTABanner";
import { FAQ } from "../components/sections/FAQ";
import { Gallery } from "../components/sections/Gallery";
import { Hero } from "../components/sections/Hero";
import { Pricing } from "../components/sections/Pricing";
import { Schedule } from "../components/sections/Schedule";
import { Services } from "../components/sections/Services";
import { Testimonials } from "../components/sections/Testimonials";
import { Trainers } from "../components/sections/Trainers";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Trainers />
        <Pricing />
        <Schedule />
        <Gallery />
        <Testimonials />
        <Contact />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
      <FloatingButton />
    </div>
  );
};

export default Index;
