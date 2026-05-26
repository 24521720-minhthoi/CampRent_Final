"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Star, TrendingUp } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ease, t } from "@/lib/motion";
import { AnimatedNumber } from "@/components/motion/animated-number";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
};

const item = {
  hidden:  { opacity: 0, y: 32, filter: "blur(8px)"  },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)",
    transition: { duration: 0.7, ease: ease.smooth } },
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 22 });
  const rotateX = useTransform(springY, [-300, 300], [4, -4]);
  const rotateY = useTransform(springX, [-300, 300], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-background py-20 lg:py-32"
    >
      {/* ── Animated background orbs ─────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="hero-orb-1 absolute -top-40 -right-32 h-[600px] w-[600px] rounded-full bg-primary/12 blur-[100px]" />
        <div className="hero-orb-2 absolute -bottom-56 -left-32 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[120px]" />
        <div className="hero-orb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-cyan-400/6 blur-[80px]" />
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.25)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.25)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_60%,transparent_100%)]" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left — Content ────────────────────────────────────── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Nền tảng thuê đồ outdoor #1 Việt Nam
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={item} className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-balance">
                Thuê đồ cắm trại{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-primary">dễ dàng</span>
                  <svg
                    className="absolute -bottom-0.5 left-0 w-full text-primary/35"
                    height="8" viewBox="0 0 200 8" fill="none" aria-hidden
                  >
                    <motion.path
                      d="M2 5 Q50 2 100 5 Q150 8 198 5"
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.9, duration: 0.7, ease: ease.smooth }}
                    />
                  </svg>
                </span>
                , khám phá tự nhiên
              </h1>

              <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                Từ lều trại, ba lô trekking đến bếp dã ngoại — tất cả sẵn sàng cho chuyến phượt của bạn, từ{" "}
                <strong className="font-semibold text-foreground">25.000đ/ngày</strong>.
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-3">
              <Link href="/products">
                <Button
                  size="lg"
                  className="relative h-12 overflow-hidden rounded-xl px-7 font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/35 transition-shadow duration-300 group"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Khám phá ngay
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                  {/* Shine sweep */}
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 group-hover:translate-x-full transition-transform duration-700" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="h-12 rounded-xl px-7 font-medium border-border/60 bg-transparent hover:border-primary/40 hover:text-primary transition-all duration-200"
              >
                Xem hướng dẫn
              </Button>
            </motion.div>

            {/* Trust row */}
            <motion.div variants={item} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                Đặt cọc hoàn 100%
              </span>
              <span className="hidden sm:block w-px h-4 bg-border" />
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
                4.9/5 đánh giá
              </span>
              <span className="hidden sm:block w-px h-4 bg-border" />
              <span className="flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-primary shrink-0" />
                3.000+ chuyến đi
              </span>
            </motion.div>

            {/* Stats mini */}
            <motion.div
              variants={item}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-border/60"
            >
              {[
                { value: 500, suffix: "+", label: "Sản phẩm" },
                { value: 3000, suffix: "+", label: "Chuyến đi" },
                { value: 99,  suffix: "%", label: "Hài lòng"  },
              ].map(({ value, suffix, label }) => (
                <div key={label} className="space-y-0.5">
                  <div className="text-2xl font-extrabold text-foreground tabular-nums">
                    <AnimatedNumber value={value} suffix={suffix} />
                  </div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right — Hero image with 3D parallax ──────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: ease.smooth }}
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/8 to-muted/20 p-2.5 ring-1 ring-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&q=85"
                alt="CampRent — Cho thuê đồ cắm trại"
                className="w-full h-auto rounded-2xl"
              />

              {/* Floating badge — top right */}
              <motion.div
                initial={{ opacity: 0, x: 16, y: -12, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{ delay: 1.0, ...t.spring }}
                className="absolute top-5 right-5 flex items-center gap-2 rounded-2xl bg-background/92 px-4 py-2.5 shadow-xl ring-1 ring-border/40 backdrop-blur-md"
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-sm font-semibold">500+ sản phẩm sẵn</span>
              </motion.div>

              {/* Floating badge — bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -16, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{ delay: 1.2, ...t.spring }}
                className="absolute bottom-5 left-5 rounded-2xl bg-background/92 px-4 py-2.5 shadow-xl ring-1 ring-border/40 backdrop-blur-md"
              >
                <div className="text-xs text-muted-foreground">Giá thuê từ</div>
                <div className="text-xl font-extrabold text-primary leading-tight">25.000đ/ngày</div>
              </motion.div>
            </div>

            {/* Glow behind image */}
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-primary/10 blur-3xl scale-110 opacity-60" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
