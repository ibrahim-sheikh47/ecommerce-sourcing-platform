"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Check, Mail, Phone, Loader2 } from "lucide-react";
import { SectionHeader } from "./common";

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
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          subject: form.subject || "New contact message",
          message: form.message,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSent(true);
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 lg:py-36"
      style={{ background: "#13315C" }}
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
            {/* Phone card — two separate clickable numbers */}
            <div
              className="flex items-start gap-4 p-5 rounded-2xl border border-white/5 hover:border-[#F58B00]/50 transition-colors duration-300"
              style={{ background: "#0d2540" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(225,118,34,0.1)" }}
              >
                <Phone size={20} className="text-[#F58B00]" />
              </div>
              <div className="min-w-0 ">
                <p className="text-white/45 text-xs font-semibold uppercase tracking-wider mb-1">
                  Phone & WhatsApp
                </p>
                <p className="flex items-center gap-3">
                <a
                  href="tel:+923234264200"
                  className="block text-white font-semibold break-all hover:underline"
                >
                  +923234264200
                </a>
                ,
                <a
                  href="tel:+923080004231"
                  className="block text-white font-semibold break-all hover:underline"
                >
                  +923080004231
                </a>
                </p>
                <p className="text-white/40 text-sm mt-1">
                  Mon–Sat, 9am–9pm PKT
                </p>
              </div>
            </div>

            {/* Email card */}
            <a
              href="mailto:support@ecommotive.com"
              className="flex items-start gap-4 p-5 rounded-2xl border border-white/5 hover:border-[#F58B00]/50 transition-colors duration-300"
              style={{ background: "#0d2540" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(225,118,34,0.1)" }}
              >
                <Mail size={20} className="text-[#F58B00]" />
              </div>
              <div className="min-w-0">
                <p className="text-white/45 text-xs font-semibold uppercase tracking-wider mb-1">
                  Email Support
                </p>
                <p className="text-white font-semibold break-all hover:underline">
                  support@ecommotive.com
                </p>
                <p className="text-white/40 text-sm">We reply within 1 hour</p>
              </div>
            </a>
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
                <h3 className="text-white font-bold text-2xl mb-2">
                  Message Sent!
                </h3>
                <p className="text-white/50">
                  We will get back to you within 2 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {(["name", "email"] as const).map((field) => (
                    <div key={field}>
                      <label className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">
                        {field === "name" ? "Full Name" : "Email"}
                      </label>
                      <input
                        type={field === "email" ? "email" : "text"}
                        required
                        disabled={sending}
                        value={form[field]}
                        onChange={(e) =>
                          setForm({ ...form, [field]: e.target.value })
                        }
                        placeholder={
                          field === "name" ? "John Smith" : "john@store.com"
                        }
                        className="w-full rounded-xl px-4 py-3 text-white placeholder:text-white/25 focus:outline-none text-sm transition-all disabled:opacity-60"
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
                    disabled={sending}
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="How can we help?"
                    className="w-full rounded-xl px-4 py-3 text-white placeholder:text-white/25 focus:outline-none text-sm disabled:opacity-60"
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
                    disabled={sending}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell us about your business and what you need..."
                    className="w-full rounded-xl px-4 py-3 text-white placeholder:text-white/25 focus:outline-none text-sm resize-none disabled:opacity-60"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  />
                </div>

                {error && (
                  <p className="text-red-400 text-sm text-center">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-4 bg-[#F58B00] hover:bg-[#f0913c] text-white font-bold rounded-xl transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                  style={{ boxShadow: "0 8px 24px rgba(225,118,34,0.25)" }}
                >
                  {sending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
