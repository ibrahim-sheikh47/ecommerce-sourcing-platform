import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Features } from "@/components/sections/features";
import { ProductCategories } from "@/components/sections/categories";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { Stats } from "@/components/sections/stats";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Consultation } from "@/components/sections/consultation";
import { Footer } from "@/components/sections/footer";

export default function App() {
  return (
    <div style={{ fontFamily: "DM Sans, sans-serif" }}>
      <style>{`html { scroll-behavior: smooth; } ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #08182d; } ::-webkit-scrollbar-thumb { background: #184571; border-radius: 3px; } ::-webkit-scrollbar-thumb:hover { background: #e17622; }`}</style>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Features />
      <ProductCategories />
      <Testimonials />
      <Pricing />
      <Stats />
      <FAQ />
      <Contact />
      <Consultation />
      <Footer />
    </div>
  );
}
