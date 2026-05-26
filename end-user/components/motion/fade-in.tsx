"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { v, t, staggerContainer } from "@/lib/motion";

// ─── FadeIn ────────────────────────────────────────────────────────────────────
interface FadeInProps {
  children: React.ReactNode;
  variant?: keyof typeof v;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  margin?: string;
  as?: React.ElementType;
}

export function FadeIn({
  children,
  variant = "fadeUp",
  delay = 0,
  duration,
  className,
  once = true,
  margin = "-60px",
  as,
}: FadeInProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });
  const Tag = motion[as as "div" ?? "div"] ?? motion.div;

  return (
    <motion.div
      ref={ref}
      variants={v[variant]}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ ...t.medium, ...(duration ? { duration } : {}), delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── StaggerContainer ──────────────────────────────────────────────────────────
interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  once?: boolean;
  margin?: string;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.09,
  delayChildren = 0,
  once = true,
  margin = "-60px",
}: StaggerContainerProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer(staggerDelay, delayChildren)}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── StaggerItem ───────────────────────────────────────────────────────────────
interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof v;
}

export function StaggerItem({ children, className, variant = "fadeUp" }: StaggerItemProps) {
  return (
    <motion.div variants={v[variant]} transition={t.medium} className={className}>
      {children}
    </motion.div>
  );
}
