import type { Metadata } from "next";
import React from "react";
import { PageTransition } from "@/components/providers/page-transition";
import { AppHeader } from "@/components/layout/app-header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: {
    template: "%s | CampRent Shop",
    absolute: "CampRent Shop | Quản lý cửa hàng outdoor",
  },
};

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AppHeader />
      <PageTransition>{children}</PageTransition>
      <Footer />
    </>
  );
}
