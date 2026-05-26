import React from "react";
import Sidebar from "@/components/layout/sidebar";
import { PageTransition } from "@/components/providers/page-transition";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen gap-10 mr-10">
      <Sidebar />
      <main className="flex-1 overflow-auto items-end">
        <div className="container py-6">
          <PageTransition>{children}</PageTransition>
        </div>
      </main>
    </div>
  );
}
