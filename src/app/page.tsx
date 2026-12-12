import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WaitlistSection } from "@/components/WaitlistSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WaitlistSection />
        <ManifestoSection />
      </main>
      <Footer />
    </div>
  );
}
