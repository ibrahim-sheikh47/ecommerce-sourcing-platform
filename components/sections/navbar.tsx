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
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close the mobile menu automatically when switching to desktop width
  useEffect(() => {
    const fn = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  // Solid background whenever scrolled OR the mobile menu is open
  const solid = scrolled || open;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        solid
          ? "bg-white shadow-lg border-b border-gray-200"
          : "bg-transparent"
      }`}
    >
      {/* Flex on mobile (logo left, hamburger right); grid on lg+ to center nav links */}
      <div className="relative flex w-full items-center justify-between px-4 sm:px-6 lg:mx-20 lg:w-auto lg:grid lg:grid-cols-3">
        {/* LEFT — Logo */}
        <a href="#" className="flex items-center justify-start shrink-0">
          <div className="relative w-16 h-16 md:w-24 md:h-24">
            <Image
              src="/logoo.png"
              alt="Ecommotive Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </a>

        {/* CENTER — Nav Links (desktop only) */}
        <ul className="hidden lg:flex items-center justify-center gap-20">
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

        {/* RIGHT — Desktop CTA, Hamburger on mobile */}
        <div className="ml-auto flex shrink-0 items-center justify-end gap-4">
          <a
            href="#contact"
            className="hidden lg:inline-block px-5 py-2.5 bg-[#F58B00] text-white text-sm font-bold rounded-xl hover:bg-[#d97a00] transition-colors"
          >
            FREE Consultation
          </a>

          <button
            className={`lg:hidden p-2 -mr-2 transition-colors ${
              solid
                ? "text-gray-700 hover:text-[#F58B00]"
                : "text-white/80 hover:text-white"
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu — absolutely positioned dropdown so it never affects navbar layout */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <ul className="px-6 py-5 space-y-1">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className="block font-medium py-3 text-gray-700 hover:text-[#F58B00] transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="#contact"
                  className="block w-full text-center py-3 bg-[#F58B00] text-white font-bold rounded-xl"
                  onClick={() => setOpen(false)}
                >
                  FREE Consultation
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}