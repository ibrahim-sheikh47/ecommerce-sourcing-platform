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

// ─── Footer ────────────────────────────────────────────────────────────────

export function Footer() {
  return (
    <footer className="py-16 border-t" style={{ background: "#e17622" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              LOGO
            </a>
            <p className="text-white text-sm leading-relaxed max-w-xs mb-6">
              Your end-to-end ecommerce sourcing and growth partner. Trusted by
              500+ sellers across 50 countries since 2018.
            </p>
            <div className="flex gap-3">
              {["LI", "TW", "IG", "YT"].map((s) => (
                <div
                  key={s}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white hover:text-white cursor-pointer transition-all text-xs font-bold"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
          {[
            {
              title: "Company",
              links: ["About Us", "Our Team", "Careers", "Press Kit"],
            },
            {
              title: "Services",
              links: [
                "Global Sourcing",
                "Brand Building",
                "Logistics",
                "Store Management",
              ],
            },
            {
              title: "Resources",
              links: ["Blog", "Case Studies", "Sourcing Guide", "FAQ"],
            },
          ].map(({ title, links }) => (
            <div key={title}>
              <p className="text-white font-bold text-sm mb-4">{title}</p>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-white text-sm hover:text-white/80 transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-white text-sm">
            © 2026 Ecommotive. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (l) => (
                <a
                  key={l}
                  href="#"
                  className="text-white text-xs hover:text-white/60 transition-colors"
                >
                  {l}
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
