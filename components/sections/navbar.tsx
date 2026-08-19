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

// ─── Navbar ────────────────────────────────────────────────────────────────

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#08182d]/60 backdrop-blur-2xl border-b border-white/5 shadow-2xl" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          LOGO
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <li key={n.label}>
              <a
                href={n.href}
                className="text-sm font-medium text-white/60 hover:text-white transition-colors relative group"
              >
                {n.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#e17622] group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="text-sm font-semibold text-white/60 hover:text-white transition-colors"
          >
            Sign In
          </a>
          <a
            href="#consultation"
            className="px-5 py-2.5 bg-[#e17622] hover:bg-[#f0913c] text-white text-sm font-bold rounded-xl shadow-lg shadow-[#e17622]/25 hover:shadow-[#e17622]/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            $10 Consultation
          </a>
        </div>

        <button
          className="lg:hidden text-white/80 hover:text-white p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#08182d]/95 backdrop-blur-2xl border-t border-white/5 overflow-hidden"
          >
            <ul className="px-6 py-5 space-y-4">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className="block text-white/75 hover:text-white font-medium py-1"
                    onClick={() => setOpen(false)}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#consultation"
                  className="block w-full text-center py-3 bg-[#e17622] text-white font-bold rounded-xl"
                  onClick={() => setOpen(false)}
                >
                  $10 Consultation
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
