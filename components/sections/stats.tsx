"use client";
import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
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

// ─── Stats ─────────────────────────────────────────────────────────────────

function StatCard({
  value,
  suffix,
  prefix,
  label,
  icon: Icon,
}: {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
  icon: LucideIcon;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useCounter(value, 2200, inView);

  return (
    <div ref={ref} className="text-center py-8 px-6">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 border"
        style={{
          background: "rgba(225,118,34,0.1)",
          borderColor: "rgba(225,118,34,0.15)",
        }}
      >
        <Icon size={24} className="text-[#F58B00]" />
      </div>
      <p className="font-black text-5xl text-white mb-2 tracking-tight">
        {prefix}
        {count}
        {suffix}
      </p>
      <p className="text-white/50 font-medium">{label}</p>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-8 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #13315C 0%, #0f2e4d 100%)",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(225,118,34,0.04)" }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(225,118,34,0.3), transparent)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(225,118,34,0.3), transparent)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 divide-x"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          {STATS.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
