import Footer from "@/components/Footer";
import Features from "@/components/Features";
import FinalCTA from "@/components/FinalCTA";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import ProductShowcase from "@/components/ProductShowcase";
import RoleCards from "@/components/RoleCards";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import TrustSignals from "@/components/TrustSignals";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="pt-24">
        <Hero />
        <RoleCards />
        <HowItWorks />
        <Features />
        <ProductShowcase />
        <TrustSignals />
        <Testimonials />
        <StatsBar />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
