"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Building2,
  BedDouble,
  MapPin,
  Wrench,
  CalendarCheck,
  CalendarDays,
  BarChart3,
  Mail,
  Images,
  ChevronDown,
  ExternalLink,
  LogOut,
  Menu,
  X,
  UserCircle2,
} from "lucide-react";

interface NavGroup {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  children?: { label: string; href: string; icon: React.ComponentType<{ className?: string }> }[];
}

const NAV_ITEMS: NavGroup[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  {
    id: "hotel",
    label: "Hotel & Villas",
    icon: Building2,
    children: [
      { label: "Villas / Rooms", href: "/admin/rooms", icon: BedDouble },
      { label: "Locations", href: "/admin/places", icon: MapPin },
      { label: "Amenities", href: "/admin/amenities", icon: Wrench },
    ],
  },
  {
    id: "bookings",
    label: "Bookings",
    icon: CalendarCheck,
    children: [
      { label: "All Bookings", href: "/admin/bookings", icon: CalendarCheck },
      { label: "Calendar", href: "/admin/bookings/calendar", icon: CalendarDays },
      { label: "Reports", href: "/admin/bookings/reports", icon: BarChart3 },
    ],
  },
  { id: "inquiries", label: "Inquiries & Leads", icon: Mail, href: "/admin/inquiries" },
  { id: "content", label: "Gallery & Reviews", icon: Images, href: "/admin/content" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    hotel: true,
    bookings: true,
  });
  const [checkingAuth, setCheckingAuth] = useState(true);

  const isLoginPage = pathname === "/admin/login";
  const isVillaEditorPage =
    pathname === "/admin/rooms/create" ||
    (pathname.startsWith("/admin/rooms/") && pathname !== "/admin/rooms");

  const mobilePageTitle =
    pathname === "/admin"
      ? "Dashboard"
      : pathname === "/admin/rooms"
      ? "Villas / Rooms"
      : pathname === "/admin/rooms/create"
      ? "Create Villa"
      : pathname.startsWith("/admin/rooms/")
      ? "Edit Villa"
      : pathname === "/admin/bookings"
      ? "Bookings"
      : pathname === "/admin/bookings/calendar"
      ? "Calendar"
      : pathname === "/admin/bookings/reports"
      ? "Reports"
      : pathname === "/admin/inquiries"
      ? "Inquiries"
      : pathname === "/admin/places"
      ? "Locations"
      : pathname === "/admin/amenities"
      ? "Amenities"
      : pathname === "/admin/content"
      ? "Gallery & Reviews"
      : "Admin";

  useEffect(() => {
    if (isLoginPage) {
      setCheckingAuth(false);
      return;
    }
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((data) => {
        if (!data.authenticated) {
          router.replace("/admin/login");
        } else {
          setCheckingAuth(false);
        }
      })
      .catch(() => router.replace("/admin/login"));
  }, [isLoginPage, router]);

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#f4f6fa] flex items-center justify-center text-sm text-slate-500">
        Loading Admin Panel...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-slate-800 flex">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Botble Tabler Dark Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#182433] text-slate-300 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#ff7000] text-white font-extrabold flex items-center justify-center text-sm">
              L
            </span>
            <div>
              <p className="text-sm font-bold text-white leading-tight">Live In Luxury</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Admin CMS</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            if (item.href) {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                    active
                      ? "bg-[#206bc4] text-white shadow-xs"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            }

            const isOpen = !!openGroups[item.id];
            return (
              <div key={item.id} className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setOpenGroups((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white transition cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && item.children && (
                  <div className="mt-1 ml-4 pl-3 border-l border-white/10 space-y-1">
                    {item.children.map((sub) => {
                      const SubIcon = sub.icon;
                      const active = pathname === sub.href;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition ${
                            active
                              ? "bg-[#206bc4] text-white"
                              : "text-slate-400 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <SubIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>{sub.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white transition"
          >
            <ExternalLink className="w-4 h-4" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-300 hover:bg-red-500/10 hover:text-red-200 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Header */}
        <header className="h-14 sm:h-16 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-600 active:bg-slate-100 shrink-0"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="sm:hidden text-sm font-bold text-slate-900 truncate">
              {mobilePageTitle}
            </span>
            <div className="text-xs text-slate-500 hidden sm:flex items-center gap-1.5">
              <Link href="/admin" className="hover:text-[#206bc4] font-medium">
                Admin
              </Link>
              <span>/</span>
              <span className="text-slate-800 font-semibold capitalize">
                {pathname === "/admin"
                  ? "Dashboard"
                  : pathname.replace("/admin/", "").replace(/\//g, " / ")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#206bc4] text-xs font-semibold text-slate-700 hover:text-[#206bc4] transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Website
            </Link>
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <UserCircle2 className="w-7 h-7 text-[#206bc4]" />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-none">Admin</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Super Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <main
          className={`flex-1 p-3 sm:p-6 max-w-7xl w-full mx-auto ${
            isVillaEditorPage ? "pb-24 lg:pb-6" : "pb-20 lg:pb-6"
          }`}
        >
          {children}
        </main>

        {/* Mobile Bottom Quick-Nav Bar (hidden on Villa Create/Edit which has its own sticky Save bar) */}
        {!isVillaEditorPage && (
          <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
            {[
              { label: "Home", href: "/admin", icon: LayoutDashboard },
              { label: "Villas", href: "/admin/rooms", icon: BedDouble },
              { label: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
              { label: "Inquiries", href: "/admin/inquiries", icon: Mail },
            ].map((tab) => {
              const Icon = tab.icon;
              const active =
                tab.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-lg text-[10px] font-semibold transition ${
                    active ? "text-[#206bc4]" : "text-slate-500"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-lg text-[10px] font-semibold text-slate-500 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
              <span>More</span>
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
