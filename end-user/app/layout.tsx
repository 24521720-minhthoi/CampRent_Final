import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers/providers";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "CampRent - Cho thuê đồ cắm trại & outdoor hàng đầu Việt Nam",
  description:
    "Thuê đồ cắm trại dễ dàng, giá hợp lý. Lều trại, ba lô trekking, bếp dã ngoại — tất cả sẵn sàng cho chuyến phượt của bạn tại CampRent.",
  
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${plusJakarta.variable} antialiased`}
      >
        <Providers>
          <Toaster />
          {children}
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
