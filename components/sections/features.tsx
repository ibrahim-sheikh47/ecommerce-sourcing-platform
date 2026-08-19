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

// ─── Features ─────────────────────────────────────────────────────────────

export function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="Why Choose Us"
            title="The Ecommotive"
            highlight="Advantage"
            subtitle="Four pillars that separate our clients from the competition. Not promises — proven systems delivering consistent results."
            titleColor="text-blue-900"
            subtitleColor="text-black"
          />
        </motion.div>

        <div className="space-y-20 mt-4">
          {FEATURES.map(({ icon: Icon, title, desc, tag }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div
                  className="relative rounded-3xl overflow-hidden flex items-center justify-center min-h-[260px] border"
                  style={{
                    background: "#0d2540",
                    borderColor: "rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "#184571",
                    }}
                  />
                  <div className="relative flex flex-col items-center text-center p-8">
                    <div
                      className="w-24 h-24 rounded-3xl flex items-center justify-center mb-4 border"
                      style={{
                        background: "rgba(225,118,34,0.12)",
                        borderColor: "rgba(225,118,34,0.2)",
                      }}
                    >
                      <Icon size={44} className="text-[#e17622]" />
                    </div>
                    <span
                      className="px-3 py-1.5 rounded-full text-[#e17622] text-xs font-bold uppercase tracking-wider"
                      style={{
                        background: "rgba(225,118,34,0.12)",
                        border: "1px solid rgba(225,118,34,0.2)",
                      }}
                    >
                      {tag}
                    </span>
                  </div>
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
                  style={{
                    background: "rgba(225,118,34,0.08)",
                    border: "1px solid rgba(225,118,34,0.15)",
                  }}
                >
                  <span className="text-[#e17622] text-xs font-bold uppercase tracking-wider">
                    Feature {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className="font-black text-3xl lg:text-4xl text-[#184571] mb-5 leading-tight tracking-tight"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {title}
                </h3>
                <p className="text-[#555] text-lg leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
