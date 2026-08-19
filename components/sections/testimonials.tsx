"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  ArrowRight,
  Award,
  BarChart2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Dumbbell,
  Gift,
  Globe,
  Headphones,
  Heart,
  Home,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Smartphone,
  Star,
  Target,
  TrendingUp,
  Truck,
  Users,
  X,
  Zap,
  Shield,
  Gem,
  Activity,
  Box,
  Tag,
} from "lucide-react";
import { fadeUp, stagger, SectionHeader, useCounter } from "./common";
import {
  SERVICES,
  FEATURES,
  CATEGORIES,
  TESTIMONIALS,
  PLANS,
  FAQS,
  STATS,
  NAV,
} from "@/lib/ecommotive-data";

// ─── Testimonials ──────────────────────────────────────────────────────────

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setCurrent((c) => (c + 1) % TESTIMONIALS.length),
      5500,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-28 lg:py-36 relative overflow-hidden"
      style={{
        background: "#f5f5f5",
      }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: "rgba(225,118,34,0.06)" }}
      />
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="Success Stories"
            title="What Our Clients"
            highlight="Say"
            subtitle="Real results from real sellers. This is our average client experience — not our best case."
            titleColor="text-[#184571]"
            subtitleColor="text-black"
          />
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {TESTIMONIALS.map((t, i) =>
              i === current ? (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-3xl p-8 lg:p-12 border"
                  style={{
                    background: "#184571",
                    borderColor: "rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star
                        key={j}
                        size={18}
                        fill="#e17622"
                        className="text-[#e17622]"
                      />
                    ))}
                  </div>
                  <p className="text-white/80 text-xl lg:text-2xl font-medium leading-relaxed mb-8 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={`https://images.unsplash.com/${t.img}?w=56&h=56&fit=crop&auto=format`}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover"
                      style={{ border: "2px solid rgba(225,118,34,0.3)" }}
                    />
                    <div>
                      <p
                        className="text-white font-bold text-lg"
                        style={{ fontFamily: "Outfit, sans-serif" }}
                      >
                        {t.name}
                      </p>
                      <p className="text-white/45 text-sm">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ) : null,
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-[#e17622]" : "w-3 bg-[#184571] hover:bg-white/40"}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() =>
                  setCurrent(
                    (c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                  )
                }
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-all"
                style={{
                  background: "#184571",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                aria-label="Previous"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => setCurrent((c) => (c + 1) % TESTIMONIALS.length)}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white bg-[#e17622] hover:bg-[#f0913c] transition-colors shadow-lg"
                style={{ boxShadow: "0 4px 16px rgba(225,118,34,0.3)" }}
                aria-label="Next"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
