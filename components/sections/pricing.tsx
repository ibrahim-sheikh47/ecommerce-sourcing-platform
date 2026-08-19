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

// ─── Pricing ───────────────────────────────────────────────────────────────

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [annual, setAnnual] = useState(false);

  return (
    <section
      id="pricing"
      ref={ref}
      className="py-28 lg:py-36"
      style={{ background: "#f5f5f5" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="Transparent Pricing"
            title="Plans That"
            highlight="Scale With You"
            subtitle="No hidden fees, no surprises. Pick the plan that matches your stage and grow into the next."
            titleColor="text-[#184571]"
            subtitleColor="text-[#555]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {PLANS.map(
            (
              { name, monthly, annual: ann, desc, features, cta, highlight },
              i,
            ) => (
              <motion.div
                key={name}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
                className="relative rounded-3xl p-7 lg:p-8 border transition-all duration-300"
                style={
                  highlight
                    ? {
                        background: "#e17622",
                        borderColor: "#e17622",
                        boxShadow: "0 24px 64px rgba(225,118,34,0.25)",
                      }
                    : {
                        background: "#184571",
                        borderColor: "rgba(255,255,255,0.07)",
                      }
                }
              >
                {highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-white text-[#e17622] text-xs font-black rounded-full uppercase tracking-wider shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <p
                    className={`text-sm font-bold uppercase tracking-wider mb-2 ${highlight ? "text-white/70" : "text-[#e17622]"}`}
                  >
                    {name}
                  </p>
                  <div className="flex items-end gap-1 mb-2">
                    <span
                      className="font-black text-5xl tracking-tight text-white"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      ${annual ? ann : monthly}
                    </span>
                    <span
                      className={`text-sm mb-2 ${highlight ? "text-white/60" : "text-white/40"}`}
                    >
                      /mo
                    </span>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${highlight ? "text-white/70" : "text-white/45"}`}
                  >
                    {desc}
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${highlight ? "bg-white/20" : ""}`}
                        style={
                          highlight
                            ? {}
                            : { background: "rgba(225,118,34,0.12)" }
                        }
                      >
                        <Check
                          size={11}
                          className={
                            highlight ? "text-white" : "text-[#e17622]"
                          }
                        />
                      </div>
                      <span
                        className={`text-sm ${highlight ? "text-white/80" : "text-white/60"}`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#consultation"
                  className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 ${highlight ? "bg-white text-[#e17622] hover:bg-white/90" : "text-[#e17622]"}`}
                  style={
                    highlight
                      ? {}
                      : {
                          background: "rgba(225,118,34,0.1)",
                          border: "1px solid rgba(225,118,34,0.25)",
                        }
                  }
                >
                  {cta}
                </a>
              </motion.div>
            ),
          )}
        </motion.div>
      </div>
    </section>
  );
}
