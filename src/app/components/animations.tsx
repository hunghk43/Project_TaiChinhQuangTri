/**
 * Reusable animation components using Framer Motion.
 * - FadeUp: fade + slide up when entering viewport
 * - FadeIn: fade only
 * - SlideLeft / SlideRight: slide from sides
 * - StaggerContainer + StaggerItem: stagger children
 * - ScaleIn: zoom in
 */

import { motion, useInView, type Variants } from "motion/react";
import { useRef, type ReactNode } from "react";

// ─── Shared viewport config ───────────────────────────────────────────────────
const VIEWPORT = { once: true, margin: "-80px" };

// ─── FadeUp ──────────────────────────────────────────────────────────────────
interface AnimProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  duration?: number;
}

export function FadeUp({ children, delay = 0, className, duration = 0.6 }: AnimProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── FadeIn ──────────────────────────────────────────────────────────────────
export function FadeIn({ children, delay = 0, className, duration = 0.5 }: AnimProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── SlideLeft ────────────────────────────────────────────────────────────────
export function SlideLeft({ children, delay = 0, className, duration = 0.6 }: AnimProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -48 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── SlideRight ───────────────────────────────────────────────────────────────
export function SlideRight({ children, delay = 0, className, duration = 0.6 }: AnimProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 48 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── ScaleIn ──────────────────────────────────────────────────────────────────
export function ScaleIn({ children, delay = 0, className, duration = 0.5 }: AnimProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Stagger Container + Item ─────────────────────────────────────────────────
const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

interface StaggerProps { children: ReactNode; className?: string; delay?: number; }

export function StaggerContainer({ children, className, delay = 0 }: StaggerProps) {
  return (
    <motion.div
      variants={{ ...staggerContainer, show: { ...staggerContainer.show, transition: { staggerChildren: 0.1, delayChildren: delay } } }}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}

// ─── Hero entrance (sequence: title → sub → button) ──────────────────────────
export function HeroEntrance({ children, index = 0, className = "" }: { children: ReactNode; index?: number; className?: string }) {
  return (
    <motion.div
      className={`w-full ${className}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Hover card wrapper ───────────────────────────────────────────────────────
export function HoverCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(0,0,0,0.12)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Counter animation ────────────────────────────────────────────────────────
export function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-4 px-2"
    >
      <div className="text-white font-bold" style={{ fontSize: "clamp(20px, 3vw, 28px)" }}>{value}</div>
      <div className="text-green-300 text-xs mt-1">{label}</div>
    </motion.div>
  );
}
