"use client";

import { TrendingUp, Users, Tent, Award } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { v, t, staggerContainer } from "@/lib/motion";
import { FadeIn } from "@/components/motion/fade-in";
import { AnimatedNumber } from "@/components/motion/animated-number";

const stats = [
  {
    icon: Tent,
    numericValue: 500,
    suffix: "+",
    label: "Sản phẩm outdoor",
    description: "Lều, ba lô, bếp, đèn và nhiều hơn",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Users,
    numericValue: 3000,
    suffix: "+",
    label: "Chuyến đi thành công",
    description: "Từ cắm trại đến leo núi",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: TrendingUp,
    numericValue: 99,
    suffix: "%",
    label: "Tỷ lệ hài lòng",
    description: "Thiết bị chất lượng cao",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: Award,
    numericValue: 24,
    suffix: "/7",
    label: "Hỗ trợ tư vấn",
    description: "AI Chatbot & đội ngũ support",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

export function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-muted/20" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,hsl(var(--primary)/0.05),transparent)]" />

      <div className="container relative mx-auto px-4">

        <FadeIn className="text-center space-y-3 mb-14">
          <span className="inline-block rounded-full bg-primary/8 border border-primary/15 px-3.5 py-1 text-xs font-semibold text-primary uppercase tracking-wider">
            Tại sao chọn chúng tôi
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-balance">
            Đối tác đáng tin cậy cho mọi chuyến đi
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Cam kết mang đến trải nghiệm thuê đồ outdoor tốt nhất — thiết bị chính hãng, giá hợp lý.
          </p>
        </FadeIn>

        <motion.div
          ref={ref}
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={v.scaleIn}
              transition={t.medium}
              className="group relative rounded-2xl border border-border/50 bg-card p-7 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:border-primary/20 overflow-hidden"
            >
              {/* Glow on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-gradient-to-br from-primary/4 to-transparent" />

              <div className="relative space-y-4">
                {/* Icon */}
                <div className={`mx-auto w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                  <stat.icon className={`h-5.5 w-5.5 ${stat.color}`} />
                </div>

                {/* Value */}
                <div>
                  <div className="text-4xl font-extrabold text-foreground tabular-nums">
                    <AnimatedNumber value={stat.numericValue} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1.5 font-semibold text-base">{stat.label}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.description}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
