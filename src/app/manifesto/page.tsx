import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ManifestoSection } from "@/components/ManifestoSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "The Vett Trust Manifesto | Vett",
  description:
    "Because, Trust is not Bought, It's Earned. Read the Vett Trust Manifesto.",
};

export default function ManifestoPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <ManifestoSection standalone />
      </main>
      <Footer />
    </div>
  );
}
