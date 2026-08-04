import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import Pillars from "@/components/Pillars";
import Modules from "@/components/Modules";
import Industries from "@/components/Industries";
import Stories from "@/components/Stories";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-ink-950">
      <Navbar />
      <Hero />
      <LogoStrip />
      <Pillars />
      <Modules />
      <Industries />
      <Stories />
      <CTA />
      <Footer />
    </main>
  );
}