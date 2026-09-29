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

// ─── Services ──────────────────────────────────────────────────────────────

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
      ref={ref}
      className="py-28 lg:py-36"
      style={{ background: "#13315C" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="What We Do"
            title="Services That"
            highlight="Drive Results"
            subtitle="From supplier sourcing to store management — end-to-end ecommerce services engineered for measurable growth."
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map(({ icon: Icon, title, desc }, i) => (
            <motion.a
            href="#contact"

              key={title}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative p-7 rounded-3xl border overflow-hidden cursor-default transition-all duration-300 cursor-pointer"
              style={{
                background: "#0d254090",
                borderColor: "rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(225,118,34,0.05), transparent)",
                }}
              />
              <div className="relative">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 border transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "rgba(225,118,34,0.1)",
                    borderColor: "rgba(225,118,34,0.15)",
                  }}
                >
                  <Icon size={22} className="text-[#F58B00]" />
                </div>
                <h3 className="font-bold text-xl text-white mb-3">{title}</h3>
                <p className="text-white/50 leading-relaxed text-sm">{desc}</p>
                <div className="mt-5 flex items-center gap-2 text-[#F58B00] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
