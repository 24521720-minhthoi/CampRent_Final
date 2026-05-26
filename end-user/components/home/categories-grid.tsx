"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { v, t, staggerContainer, ease } from "@/lib/motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Category } from "@/lib/types";

export function CategoriesGrid({ categories }: { categories: Category[] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const featured = categories.slice(0, 4);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-muted/20" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,hsl(var(--primary)/0.06),transparent)]" />

      <div className="container relative mx-auto px-4">

        {/* Header */}
        <FadeIn className="text-center space-y-3 mb-14">
          <span className="inline-block rounded-full bg-primary/8 border border-primary/15 px-3.5 py-1 text-xs font-semibold text-primary uppercase tracking-wider">
            Danh mục
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-balance">
            Khám phá danh mục sản phẩm
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Từ lều trại đến thiết bị leo núi — đầy đủ mọi thứ cho chuyến đi của bạn.
          </p>
        </FadeIn>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {featured.map((category, i) => (
            <motion.div key={category.id} variants={v.fadeUp} transition={t.medium}>
              <Link href={`/categories/${category.id}`} className="block h-full group">
                <div className="relative h-full overflow-hidden rounded-2xl bg-card border border-border/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:border-primary/20">

                  {/* Image */}
                  <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/6 to-muted/30">
                    <img
                      src={category.image_url}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-bold text-base group-hover:text-primary transition-colors duration-150">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {category.description}
                    </p>
                    <div className="flex items-center gap-1 text-primary text-sm font-semibold pt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Xem thêm
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </div>

                  {/* Gradient border on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ring-1 ring-primary/20" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
