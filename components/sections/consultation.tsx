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

// ─── Consultation ──────────────────────────────────────────────────────────

export function Consultation() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="consultation"
      ref={ref}
      className="py-28 lg:py-36 relative overflow-hidden"
      style={{
        background: "white",
      }}
    >
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: "rgba(225,118,34,0.1)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: "rgba(225,118,34,0.07)" }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(225,118,34,0.2), transparent)",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 border rounded-full mb-6"
            style={{
              background: "rgba(225,118,34,0.12)",
              borderColor: "rgba(225,118,34,0.25)",
            }}
          >
            <Calendar size={14} className="text-[#e17622]" />
            <span className="text-[#e17622] text-sm font-semibold">
              30-Minute Strategy Session
            </span>
          </div>

          <h2
            className="font-black text-5xl lg:text-6xl text-[#184571] mb-6 leading-tight tracking-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Ready to Scale Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e17622] to-[#f0b060]">
              Ecommerce?
            </span>
          </h2>

          <p className="text-[#333] text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Book your 30-minute strategy consultation. We will analyze your
            setup, identify growth gaps, and show you exactly how Ecommotive can
            help you scale — no pitch, pure value.
          </p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="rounded-3xl p-10 max-w-md mx-auto border"
              style={{
                background: "rgba(255,255,255,0.06)",
                borderColor: "rgba(255,255,255,0.12)",
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(74,222,128,0.12)" }}
              >
                <Check size={32} className="text-green-400" />
              </div>
              <h3
                className="text-white font-black text-2xl mb-2"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                You are booked!
              </h3>
              <p className="text-white/55">
                Check your inbox — we will confirm your session within 30
                minutes.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
            >
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="flex-1 rounded-xl px-5 py-4 text-black transition-colors border border-[#184571]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 rounded-xl px-5 py-4 text-black  transition-colors border border-[#184571]"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-[#e17622] hover:bg-[#f0913c] text-white font-black rounded-xl transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                style={{ boxShadow: "0 8px 32px rgba(225,118,34,0.35)" }}
              >
                Book Call
              </button>
            </motion.form>
          )}

          <p className="text-white/35 text-sm mt-5">
            No credit card required. Zero commitment. 100% free.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
