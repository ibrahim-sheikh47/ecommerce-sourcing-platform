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

// ─── About ─────────────────────────────────────────────────────────────────

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 lg:py-36 relative overflow-hidden bg-[#f5f5f5]"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=680&h=520&fit=crop&auto=format"
              alt="Ecommotive team collaborating"
              className="w-full h-[420px] object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(24,69,113,0.5), transparent)",
              }}
            />
          </div>
          <div
            className="absolute -bottom-5 -right-5 w-full h-full rounded-3xl border pointer-events-none"
            style={{ borderColor: "rgba(225,118,34,0.2)", zIndex: -1 }}
          />
          <div
            className="absolute -top-5 -right-5 rounded-2xl px-5 py-4 shadow-2xl"
            style={{
              background: "#e17622",
              boxShadow: "0 16px 40px rgba(225,118,34,0.35)",
            }}
          >
            <p
              className="text-white font-black text-3xl leading-none"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              6+
            </p>
            <p className="text-white text-xs font-medium mt-1">
              Years in Business
            </p>
          </div>
          <div className="absolute -bottom-5 -left-5 border border-black/10 rounded-2xl px-5 py-4 shadow-xl bg-white">
            <p
              className="text-[#e17622] font-black text-3xl leading-none"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              500+
            </p>
            <p className="text-black text-xs font-medium mt-1">
              Active Clients
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 border rounded-full mb-5"
            style={{
              background: "rgba(225,118,34,0.08)",
              borderColor: "rgba(225,118,34,0.2)",
            }}
          >
            <span className="text-[#e17622] text-sm font-semibold">
              Our Story
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-black text-4xl lg:text-5xl text-[#184571] mb-5 leading-tight tracking-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Built by Sellers,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e17622] to-[#f0b060]">
              For Sellers.
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-black/55 text-lg leading-relaxed mb-5"
          >
            Ecommotive was founded in 2018 by ecommerce entrepreneurs frustrated
            by unreliable suppliers, opaque pricing, and agencies that promised
            the world but delivered mediocrity.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="text-black/45 leading-relaxed mb-10"
          >
            Today we are the trusted sourcing and growth partner for 500+ brands
            across 50 countries. From first-time sellers to 7-figure operators,
            our reputation rests on one principle: your success is our only
            metric.
          </motion.p>
          <motion.div variants={stagger} className="grid grid-cols-2 gap-3">
            {[
              { icon: Users, label: "500+ Active Clients" },
              { icon: Globe, label: "50 Countries Served" },
              { icon: Award, label: "98% Retention Rate" },
              { icon: Package, label: "10,000+ Products Sourced" },
            ].map(({ icon: Icon, label }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="flex items-center gap-3 p-3.5 rounded-xl border transition-colors"
                style={{
                  background: "rgba(0,0,0,0.04)",
                  borderColor: "rgba(0,0,0,0.06)",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(225,118,34,0.12)" }}
                >
                  <Icon size={16} className="text-[#e17622]" />
                </div>
                <span className="text-black/75 text-sm font-medium">
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="mt-8 hover:bg-[#184571] text-[#e17622] hover:text-[#fff] w-max rounded-full p-3 px-5"
          >
            <a
              href="#services"
              className="group inline-flex items-center gap-2  font-bold  transition-colors"
            >
              Explore our services{" "}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
