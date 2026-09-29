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
import WhatsAppFloat from "../components/WhatsappFloat";
import { Reveal } from "@/components/reveal";

export default function App() {
  return (
    <div
      className="w-full max-w-full overflow-x-clip bg-white"
      style={{ fontFamily: "DM Sans, sans-serif" }}
    >
      <style>{`
        html, body { max-width: 100%; overflow-x: clip; background: #ffffff; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #ffffff; }
        ::-webkit-scrollbar-thumb { background: #13315C; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #F58B00; }
      `}</style>
      <WhatsAppFloat />
      <Navbar />
      <Hero />
      <Reveal><About /></Reveal>
      <Reveal><Services /></Reveal>
      <Reveal><Features /></Reveal>
      {/* <ProductCategories /> */}
      <Reveal><Testimonials /></Reveal>
      {/* <Pricing /> */}
      <Reveal><Stats /></Reveal>
      <Reveal><FAQ /></Reveal>
      <Reveal><Contact /></Reveal>
      {/* <Consultation /> */}
      <Reveal y={30}><Footer /></Reveal>
    </div>
  );
}