"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { Star, Heart, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { ProductStatus } from "@/lib/enum";
import { getProducts } from "@/services/products";
import { useQuery } from "@tanstack/react-query";
import PaginationControl from "@/components/pagination-control";
import { ProductsGridSkeleton } from "@/components/products/product-card-skeleton";

export function ProductsGrid() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [page, setPage] = useState(1);

  const { data: paginated, isLoading } = useQuery({
    queryKey: ["products", page],
    queryFn: () => getProducts(page, 6),
    staleTime: Infinity,
  });

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  if (isLoading)
    return (
      <div className="space-y-6">
        <ProductsGridSkeleton />
      </div>
    );

  if (paginated?.data.length === 0 || !paginated)
    return <div>Không có sản phẩm nào.</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {paginated.data.map((product) => (
          <Card
            key={product.id}
            className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 rounded-2xl border border-border/50 bg-card overflow-hidden"
          >
            {/* Image */}
            <div className="relative">
              <Link href={`/products/${product.id}`}>
                <div className="aspect-4/3 overflow-hidden bg-muted/30">
                  <img
                    src={product.image_url || "/file.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </Link>

              {/* Status Badge */}
              <Badge
                className={`absolute top-3 left-3 text-xs font-semibold shadow-sm ${
                  product.status === ProductStatus.IN_STOCK
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                    : "bg-amber-500 hover:bg-amber-600 text-white"
                }`}
              >
                {product.status === ProductStatus.IN_STOCK
                  ? "Còn hàng"
                  : "Đang thuê"}
              </Badge>

              {product.pricing?.sale_badge && (
                <Badge
                  variant="destructive"
                  className="absolute top-3 right-10 text-xs font-bold shadow-sm"
                >
                  SALE
                </Badge>
              )}

              {/* Favorite Button */}
              <button
                className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-white/80 backdrop-blur shadow-sm hover:bg-white transition-all ${
                  favorites.includes(product.id) ? "text-red-500" : "text-muted-foreground hover:text-red-400"
                }`}
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart
                  className={`h-4 w-4 transition-transform group-hover:scale-110 ${
                    favorites.includes(product.id) ? "fill-red-500" : ""
                  }`}
                />
              </button>
            </div>

            <CardContent className="p-5">
              <div className="space-y-3">
                {/* Name */}
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1.5">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">(4.8) · {product.stock} còn lại</span>
                </div>

                {/* Deposit info */}
                {product.deposit_amount && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>Đặt cọc: <span className="font-medium text-foreground">{formatCurrency(product.deposit_amount)}</span> (hoàn trả)</span>
                  </div>
                )}

                {/* Price + CTA */}
                <div className="flex items-end justify-between pt-1 border-t border-border/50">
                  <div>
                    <div className="text-xl font-extrabold text-primary leading-none">
                      {formatCurrency(product.pricing?.final_price ?? product.price)}
                    </div>
                    {product.pricing?.sale_badge && (
                      <div className="text-xs text-muted-foreground line-through mt-0.5">
                        {formatCurrency(product.pricing.base_price)}
                      </div>
                    )}
                    <div className="text-xs text-muted-foreground mt-0.5">/ ngày</div>
                  </div>

                  <Link href={`/products/${product.id}`}>
                    <Button
                      size="sm"
                      className="rounded-xl text-xs font-semibold h-9 px-4 shadow-sm"
                    >
                      Xem chi tiết
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <PaginationControl
        current_page={paginated.current_page}
        last_page={paginated.last_page}
        onChange={(p: number) => setPage(p)}
      />
    </div>
  );
}
