"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BookingRecord } from "@/lib/adminStore";

export default function AdminBookingCalendarPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(11); // December (0-indexed)

  useEffect(() => {
    fetch("/api/bookings")
      .then((r) => r.json())
      .then((d) => setBookings(d.bookings || []));
  }, []);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const monthLabel = new Date(year, month, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Booking Calendar</h1>
          <p className="text-xs text-slate-500">Visual monthly availability across villas</p>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-2">
          <button
            type="button"
            onClick={prevMonth}
            className="p-2 rounded-lg bg-white border border-slate-200 hover:border-[#206bc4] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-bold text-slate-800 min-w-[140px] text-center">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={nextMonth}
            className="p-2 rounded-lg bg-white border border-slate-200 hover:border-[#206bc4] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200 text-center text-[11px] font-bold uppercase text-slate-500 py-2.5">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 divide-x divide-y divide-slate-100">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="min-h-[92px] bg-slate-50/40" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(
              2,
              "0"
            )}`;
            const dayBookings = bookings.filter(
              (b) => b.status !== "cancelled" && dateStr >= b.checkIn && dateStr <= b.checkOut
            );

            return (
              <div key={day} className="min-h-[92px] p-2">
                <span className="text-xs font-semibold text-slate-700">{day}</span>
                <div className="mt-1 space-y-1">
                  {dayBookings.map((b) => (
                    <div
                      key={b._id}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-semibold truncate ${
                        b.status === "confirmed"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                      title={`${b.villaName} — ${b.name}`}
                    >
                      {b.villaName}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </div>
  );
}
