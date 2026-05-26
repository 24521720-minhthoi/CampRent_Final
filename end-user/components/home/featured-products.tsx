"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, ShieldCheck } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { formatCurrency } from "@/lib/utils";
import { v, t, staggerContainer } from "@/lib/motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Product } from "@/lib/types";
import { getProductStatusLabel } from "@/lib/utils/status-mapper";

export function FeaturedProducts({ products }: { products: Product[] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const featured = products.slice(0, 6);

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_50%,hsl(var(--primary)/0.04),transparent)]" />

      <div className="container relative mx-auto px-4">

        {/* Header */}
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-primary/8 border border-primary/15 px-3.5 py-1 text-xs font-semibold text-primary uppercase tracking-wider">
              Nổi bật
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-balance">
              Sản phẩm nổi bật
            </h2>
            <p className="text-base text-muted-foreground max-w-md">
              Được yêu thích nhất — chất lượng cao, giá hợp lý, sẵn sàng ngay hôm nay.
            </p>
          </div>
          <Link href="/products" className="shrink-0">
            <Button variant="outline" className="rounded-xl border-border/60 bg-transparent hover:border-primary/40 hover:text-primary gap-2 transition-all">
              Xem tất cả
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </FadeIn>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featured.map((product) => (
            <motion.div
              key={product.id}
              variants={v.fadeUp}
              transition={t.medium}
              className="group relative flex flex-col rounded-2xl border border-border/50 bg-card overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:border-primary/20"
            >
              {/* Image */}
              <div className="relative aspect-4/3 overflow-hidden bg-muted/20">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Status badge */}
                <Badge
                  className={`absolute top-3 left-3 text-xs font-semibold shadow-sm ${
                    product.status === "available"
                      ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                      : "bg-amber-500 hover:bg-amber-600 text-white"
                  }`}
                >
                  {getProductStatusLabel(product.status)}
                </Badge>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5 space-y-3">
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-colors duration-150 line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1.5">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">(4.8)</span>
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Price + CTA */}
                <div className="flex items-end justify-between pt-3 border-t border-border/50">
                  <div>
                    <div className="text-2xl font-extrabold text-primary leading-none">
                      {formatCurrency(product.pricing?.final_price ?? product.price)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">/ ngày</div>
                  </div>
                  <Link href={`/products/${product.id}`}>
                    <Button
                      size="sm"
                      className="rounded-xl h-9 px-4 font-semibold text-xs shadow-sm shadow-primary/20 hover:shadow-primary/30 transition-shadow"
                    >
                      Thuê ngay
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Hover glow */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-gradient-to-br from-primary/3 to-transparent" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
