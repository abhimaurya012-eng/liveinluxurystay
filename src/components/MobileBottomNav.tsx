"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Home, Image as ImageIcon, MessageCircle, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/seedData";

export default function MobileBottomNav() {
  const pathname = usePathname();

  if (pathname.startsWith("/rooms/")) {
    return null;
  }

  const items = [
    { label: "Explore", href: "/", icon: Compass },
    { label: "Villas", href: "/rooms", icon: Home },
    { label: "Gallery", href: "/galleries", icon: ImageIcon },
    { label: "Contact", href: "/contact-us", icon: Phone },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold transition ${active ? "text-[#ff7000]" : "text-neutral-500"
              }`}
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
      <a
        href={CONTACT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold text-green-600"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>
    </nav>
  );
}
