"use client";
import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/ecommotive-data";

// ─── Hero ──────────────────────────────────────────────────────────────────

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      // T0D0: ADD G1ASS EFFECT
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/video.mp4" type="video/mp4" />
        {/* Add more <source> tags for other formats if needed */}
      </video>

      {/* Overlay to maintain contrast */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(24, 69, 113, 0.5)", // adjust opacity as needed
          zIndex: 1,
        }}
      />

      {/* Background Effects (glows, grid) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 2 }}
      >
        <div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[150px]"
          style={{ background: "rgba(24,69,113,0.55)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full blur-[130px]"
          style={{ background: "rgba(225,118,34,0.09)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {/* Content - Full Width & Centered */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-28 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 border rounded-full mb-6 mx-auto"
          style={{
            background: "rgba(225,118,34,0.1)",
            borderColor: "rgba(225,118,34,0.25)",
          }}
        >
          <span className="w-2 h-2 rounded-full bg-[#F58B00] animate-pulse" />
          <span className="text-[#F58B00] text-sm font-semibold tracking-wide">
            Amazon & eBay Account Specialists
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="font-black text-white leading-[1.05] mb-6 tracking-tight"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontSize: "clamp(2.6rem, 5vw, 4.5rem)",
          }}
        >
          Get Back Online.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F58B00] via-[#f0913c] to-[#f0b060]">
            Build With Confidence.
          </span>
          <br />
          Grow Without Guesswork.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-white/55 text-lg leading-relaxed mb-10 max-w-3xl mx-auto"
        >
          We help Amazon and eBay sellers stay in business and grow it. From
          account reinstatement and custom POAs to LLC formation, virtual
          banking, and ongoing account health, we handle the compliance and the
          fires.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-wrap gap-4 mb-12 justify-center"
        >
          <a
            href="#services"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#F58B00] hover:bg-[#f0913c] text-white font-bold rounded-xl shadow-2xl transition-all duration-300 hover:-translate-y-1"
            style={{ boxShadow: "0 8px 32px rgba(225,118,34,0.3)" }}
          >
            Explore Services{" "}
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 px-8 py-4 border text-white font-bold rounded-xl transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "rgba(255,255,255,0.05)",
              borderColor: "rgba(255,255,255,0.12)",
            }}
          >
            Book $10 Consultation
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex items-center justify-center gap-5"
        >
          <div className="flex -space-x-2.5">
            {TESTIMONIALS.map((t, i) => (
              <img
                key={i}
                src={`https://images.unsplash.com/${t.img}?w=44&h=44&fit=crop&auto=format`}
                alt={t.name}
                className="w-10 h-10 rounded-full border-2 object-cover"
                style={{ borderColor: "#0d2a45" }}
              />
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-0.5 mb-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  fill="#F58B00"
                  className="text-[#F58B00]"
                />
              ))}
              <span className="text-white/60 text-sm ml-1.5">5.0</span>
            </div>
            <p className="text-white/45 text-xs">
              Trusted by 500+ sellers worldwide
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ zIndex: 10 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-9 rounded-full flex items-start justify-center pt-1.5"
          style={{ border: "2px solid rgba(255,255,255,0.15)" }}
        >
          <div className="w-1 h-2.5 bg-[#F58B00] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
