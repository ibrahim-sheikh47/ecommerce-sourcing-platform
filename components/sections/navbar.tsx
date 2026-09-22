"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/ecommotive-data";
import Image from "next/image";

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white shadow-lg border-b border-gray-200"
          : "bg-transparent"
      }`}
    >
      <div className="md:mx-20 px-6 grid grid-cols-3 items-center">
        {/* LEFT — Logo */}
        <a href="#" className="flex items-center gap-2.5 group justify-start">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <Image
              src="/logoo.png"
              alt="Ecommotive Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </a>

        {/* CENTER — Nav Links */}
        <ul className="hidden lg:flex items-center justify-center gap-7">
          {NAV.map((n) => (
            <li key={n.label}>
              <a
                href={n.href}
                className={`text-sm font-medium transition-colors relative group ${
                  scrolled
                    ? "text-gray-700 hover:text-[#F58B00]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {n.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#F58B00] group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* RIGHT — Empty on desktop, Hamburger on mobile */}
        <div className="flex items-center justify-end">
          <button
            className={`lg:hidden p-1 transition-colors ${
              scrolled
                ? "text-gray-700 hover:text-[#F58B00]"
                : "text-white/80 hover:text-white"
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`lg:hidden backdrop-blur-2xl border-t overflow-hidden ${
              scrolled
                ? "bg-white/95 border-gray-200"
                : "bg-[#08182d]/95 border-white/5"
            }`}
          >
            <ul className="px-6 py-5 space-y-4">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className={`block font-medium py-1 transition-colors ${
                      scrolled
                        ? "text-gray-700 hover:text-[#F58B00]"
                        : "text-white/75 hover:text-white"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#consultation"
                  className="block w-full text-center py-3 bg-[#F58B00] text-white font-bold rounded-xl"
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