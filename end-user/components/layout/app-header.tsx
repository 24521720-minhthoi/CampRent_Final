"use client";

import Link from "next/link";
import Image from "next/image";
import Cookies from "js-cookie";
import {
  ShoppingCart, UserIcon, Search, Menu, X, LogOut, ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ModeToggle } from "@/components/mode-toggle";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCurrentUser, logout } from "@/services/auth";
import { useGetCart } from "@/hooks/use-cart";
import Logo from "@/public/logo.svg";

const navItems = [
  { label: "Sản phẩm", href: "/products" },
  { label: "Danh mục", href: "/categories" },
  { label: "Giới thiệu", href: "/about" },
];

export function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // close mobile menu on route change
  useEffect(() => { setIsMenuOpen(false); }, [pathname]);

  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    enabled: !!Cookies.get("auth_token"),
    staleTime: Infinity,
  });

  const { data: carts } = useGetCart();

  const handleLogout = async () => {
    await logout();
    queryClient.removeQueries({ queryKey: ["user"] });
    queryClient.removeQueries({ queryKey: ["cart"] });
    Cookies.remove("auth_token");
    router.push("/login");
  };

  const doSearch = () => {
    const q = searchText.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <>
      <motion.header
        className="sticky top-0 z-50 w-full"
        animate={{
          backgroundColor: scrolled
            ? "hsl(var(--background) / 0.88)"
            : "hsl(var(--background) / 0)",
          borderBottomColor: scrolled
            ? "hsl(var(--border) / 0.6)"
            : "hsl(var(--border) / 0)",
          backdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "blur(0px)",
          boxShadow: scrolled
            ? "0 1px 24px hsl(var(--foreground) / 0.06)"
            : "none",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{ borderBottomWidth: 1, borderBottomStyle: "solid" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between gap-4">

            {/* Logo */}
            <Link href="/" className="shrink-0">
              <Image src={Logo} alt="CampRent" width={52} height={52} className="aspect-auto" />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150
                      ${active
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-primary/8"
                        transition={{ type: "spring", stiffness: 350, damping: 35 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Search */}
            <div className="hidden md:flex items-center flex-1 max-w-xs">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder="Tìm đồ cắm trại..."
                  className="pl-9 h-9 rounded-xl text-sm border-border/50 bg-muted/30 focus:bg-background transition-colors"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && doSearch()}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <ModeToggle />

              {/* Cart */}
              <Link href="/cart">
                <Button variant="ghost" size="sm" className="relative rounded-xl h-9 w-9 p-0">
                  <ShoppingCart className="h-4.5 w-4.5" />
                  {(carts?.length ?? 0) > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground"
                    >
                      {carts?.length}
                    </motion.span>
                  )}
                </Button>
              </Link>

              {/* User */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="rounded-xl h-9 gap-1.5 px-2.5 text-sm">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                        {user.name?.[0]?.toUpperCase()}
                      </span>
                      <span className="hidden sm:block max-w-24 truncate">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52 rounded-xl">
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer">Thông tin cá nhân</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/orders" className="cursor-pointer">Đơn thuê của tôi</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                      <LogOut className="mr-2 h-3.5 w-3.5" />
                      Đăng xuất
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link href="/login">
                  <Button variant="default" size="sm" className="rounded-xl h-9 px-4 text-sm font-medium hidden sm:flex">
                    Đăng nhập
                  </Button>
                </Link>
              )}

              {/* Mobile toggle */}
              <Button
                variant="ghost" size="sm"
                className="md:hidden rounded-xl h-9 w-9 p-0"
                onClick={() => setIsMenuOpen((v) => !v)}
                aria-label="Menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMenuOpen
                    ? <motion.span key="x"   initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X className="h-4.5 w-4.5" /></motion.span>
                    : <motion.span key="ham" initial={{ rotate: 90,  opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu className="h-4.5 w-4.5" /></motion.span>
                  }
                </AnimatePresence>
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-16 left-0 right-0 z-40 overflow-hidden border-b bg-background/95 backdrop-blur-md shadow-xl"
          >
            <div className="container mx-auto px-4 py-4 space-y-1">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.05, duration: 0.22 }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors
                      ${pathname.startsWith(item.href)
                        ? "bg-primary/8 text-primary"
                        : "hover:bg-muted/50 text-foreground"
                      }`}
                  >
                    {item.label}
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.22 }}
                className="pt-2"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm đồ cắm trại..."
                    className="pl-10 rounded-xl"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && doSearch()}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
