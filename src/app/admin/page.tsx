"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  BedDouble,
  CalendarCheck,
  IndianRupee,
  Mail,
  ArrowRight,
  Clock,
} from "lucide-react";
import type { Villa } from "@/data/seedData";
import type { BookingRecord, InquiryRecord } from "@/lib/adminStore";

export default function AdminDashboardPage() {
  const [rooms, setRooms] = useState<Villa[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/rooms").then((r) => r.json()),
      fetch("/api/bookings").then((r) => r.json()),
      fetch("/api/inquiries").then((r) => r.json()),
    ]).then(([rData, bData, iData]) => {
      setRooms(rData.rooms || []);
      setBookings(bData.bookings || []);
      setInquiries(iData.inquiries || []);
    });
  }, []);

  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const confirmedBookings = bookings.filter((b) => b.status === "confirmed");
  const estimatedRevenue = confirmedBookings.reduce((sum, b) => {
    const villa = rooms.find((r) => r.slug === b.villaSlug);
    return sum + (villa?.price || 20000);
  }, 0);

  const stats = [
    {
      label: "Total Villas",
      value: rooms.length,
      icon: BedDouble,
      color: "bg-blue-600",
      href: "/admin/rooms",
    },
    {
      label: "Total Bookings",
      value: bookings.length,
      sub: `${pendingCount} pending`,
      icon: CalendarCheck,
      color: "bg-emerald-600",
      href: "/admin/bookings",
    },
    {
      label: "Confirmed Revenue",
      value: `₹${estimatedRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "bg-[#ff7000]",
      href: "/admin/bookings/reports",
    },
    {
      label: "Inquiries & Leads",
      value: inquiries.length,
      icon: Mail,
      color: "bg-violet-600",
      href: "/admin/inquiries",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
        <Link
          href="/admin/rooms"
          className="px-4 py-2 rounded-lg bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-xs font-semibold transition"
        >
          + Manage Villas
        </Link>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              href={s.href}
              className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 hover:shadow-md transition"
            >
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${s.color} text-white flex items-center justify-center shrink-0`}
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 truncate">
                  {s.label}
                </p>
                <p className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 truncate">
                  {s.value}
                </p>
                {s.sub && <p className="text-[11px] text-amber-600 font-medium">{s.sub}</p>}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Bookings + Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Recent Bookings</h2>
            <Link
              href="/admin/bookings"
              className="text-xs font-semibold text-[#206bc4] inline-flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Guest</th>
                  <th className="px-4 py-3">Villa</th>
                  <th className="px-4 py-3">Dates</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.slice(0, 5).map((b) => (
                  <tr key={b._id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{b.name}</td>
                    <td className="px-4 py-3 text-slate-600">{b.villaName}</td>
                    <td className="px-4 py-3 text-slate-500">
                      {b.checkIn} → {b.checkOut}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                          b.status === "confirmed"
                            ? "bg-emerald-100 text-emerald-800"
                            : b.status === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                      No bookings yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Recent Inquiries</h2>
            <Link
              href="/admin/inquiries"
              className="text-xs font-semibold text-[#206bc4] inline-flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {inquiries.slice(0, 5).map((inq) => (
              <div key={inq._id} className="p-4 hover:bg-slate-50">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-slate-800">{inq.name}</p>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      inq.type === "partner"
                        ? "bg-orange-100 text-[#ff7000]"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {inq.type}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{inq.message}</p>
                <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {inq.email}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
