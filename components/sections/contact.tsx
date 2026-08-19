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

// ─── Contact ───────────────────────────────────────────────────────────────

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 lg:py-36"
      style={{ background: "#184571" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            tag="Get In Touch"
            title="Contact &"
            highlight="Support"
            subtitle="Have questions? Our team is available 6 days a week. We reply within 2 hours — guaranteed."
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-5"
          >
            {[
              {
                icon: Phone,
                title: "Phone & WhatsApp",
                value: "+1 (555) 123-4567",
                sub: "Mon–Sat, 9am–8pm EST",
              },
              {
                icon: Mail,
                title: "Email Support",
                value: "hello@ecommotive.com",
                sub: "We reply within 2 hours",
              },
              {
                icon: MapPin,
                title: "Headquarters",
                value: "Dubai, UAE",
                sub: "Offices in China, UK & USA",
              },
              {
                icon: Calendar,
                title: "Book a Strategy Call",
                value: "30-min Session",
                sub: "No pitch — just pure value",
              },
            ].map(({ icon: Icon, title, value, sub }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-5 rounded-2xl border"
                style={{
                  background: "#0d2540",
                  borderColor: "rgba(255,255,255,0.05)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(225,118,34,0.1)" }}
                >
                  <Icon size={20} className="text-[#e17622]" />
                </div>
                <div>
                  <p className="text-white/45 text-xs font-semibold uppercase tracking-wider mb-1">
                    {title}
                  </p>
                  <p className="text-white font-semibold">{value}</p>
                  <p className="text-white/40 text-sm">{sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl p-8 border"
            style={{
              background: "#0d2540",
              borderColor: "rgba(255,255,255,0.06)",
            }}
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center min-h-[360px] text-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(74,222,128,0.12)" }}
                >
                  <Check size={32} className="text-green-400" />
                </div>
                <h3
                  className="text-white font-bold text-2xl mb-2"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  Message Sent!
                </h3>
                <p className="text-white/50">
                  We will get back to you within 2 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  {(["name", "email"] as const).map((field) => (
                    <div key={field}>
                      <label className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">
                        {field === "name" ? "Full Name" : "Email"}
                      </label>
                      <input
                        type={field === "email" ? "email" : "text"}
                        required
                        value={form[field]}
                        onChange={(e) =>
                          setForm({ ...form, [field]: e.target.value })
                        }
                        placeholder={
                          field === "name" ? "John Smith" : "john@store.com"
                        }
                        className="w-full rounded-xl px-4 py-3 text-white placeholder:text-white/25 focus:outline-none text-sm transition-all"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="How can we help?"
                    className="w-full rounded-xl px-4 py-3 text-white placeholder:text-white/25 focus:outline-none text-sm"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  />
                </div>
                <div>
                  <label className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell us about your business and what you need..."
                    className="w-full rounded-xl px-4 py-3 text-white placeholder:text-white/25 focus:outline-none text-sm resize-none"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#e17622] hover:bg-[#f0913c] text-white font-bold rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                  style={{ boxShadow: "0 8px 24px rgba(225,118,34,0.25)" }}
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
