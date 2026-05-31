import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Portfolio from "./components/Portfolio";
import WhyChooseUs from "./components/WhyChooseUs";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#030303] text-gray-100 antialiased font-sans flex flex-col">
      {/* 1. Header (Sticky Responsive Navigation) */}
      <Header />

      <main className="flex-grow">
        {/* 2. Hero Section (Headline, Subheadline, CTA, Premium visual) */}
        <Hero />

        {/* 3. Benefits Section (Dynamic 6 core benefits) */}
        <Benefits />

        {/* 4. Portfolio Section (3 premium restaurant mockup showcases) */}
        <Portfolio />

        {/* 5. Why Choose Boost (credentials, advantages, stats) */}
        <WhyChooseUs />

        {/* 6. Pricing Section (starter, highlighted professional, premium plans) */}
        <Pricing />

        {/* 7. Testimonials Section (3 local Syrian owner reviews) */}
        <Testimonials />

        {/* 8. FAQ Section (Collapsible local detail questions) */}
        <FAQ />

        {/* 9. Final CTA Section (RTL high-convert banner) */}
        <CTA />
      </main>

      {/* 10. Footer Section (Agency credentials & details) */}
      <Footer />

      {/* 11. Sticky/Floating WhatsApp Interactive Action Button */}
      <WhatsAppButton />
    </div>
  );
}
