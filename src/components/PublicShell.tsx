"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFullScreen =
    pathname.startsWith("/admin") || pathname.endsWith("/tour");

  if (isFullScreen) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-full flex flex-col pb-16 md:pb-0">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
