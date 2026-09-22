import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";

export const fadeUp = {
  hidden: { opacity: 0, y: 44 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.1,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};
export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
export function useCounter(end: number, duration = 2200, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setCount(Math.round(p * end));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [end, duration, active]);
  return count;
}

interface SectionHeaderProps {
  tag: string;
  title: string;
  highlight: string;
  subtitle: string;
  tagColor?: string;
  tagBgColor?: string;
  tagBorderColor?: string;
  titleColor?: string;
  highlightGradientFrom?: string;
  highlightGradientTo?: string;
  subtitleColor?: string;
}

export function SectionHeader({
  tag,
  title,
  highlight,
  subtitle,
  tagColor = "#F58B00",
  tagBgColor = "rgba(225,118,34,0.1)",
  tagBorderColor = "rgba(225,118,34,0.2)",
  titleColor = "text-white",
  highlightGradientFrom = "#F58B00",
  highlightGradientTo = "#f0b060",
  subtitleColor = "text-white/55",
}: SectionHeaderProps) {
  return (
    <div className="text-center mb-16">
      <div
        className="inline-flex items-center gap-2 px-4 py-2 border rounded-full mb-5"
        style={{
          background: tagBgColor,
          borderColor: tagBorderColor,
        }}
      >
        <span className="text-sm font-semibold" style={{ color: tagColor }}>
          {tag}
        </span>
      </div>
      <h2
        className={`font-black text-4xl lg:text-5xl mb-5 leading-tight tracking-tight ${titleColor}`}
      >
        {title}{" "}
        <span
          className="text-transparent bg-clip-text bg-gradient-to-r"
          style={{
            backgroundImage: `linear-gradient(to right, ${highlightGradientFrom}, ${highlightGradientTo})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {highlight}
        </span>
      </h2>
      <p
        className={`text-lg max-w-2xl mx-auto leading-relaxed font-light ${subtitleColor}`}
      >
        {subtitle}
      </p>
    </div>
  );
}
