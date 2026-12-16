"use client";

import { useEffect, useState } from "react";
import type { Villa } from "@/data/seedData";
import type { BookingRecord } from "@/lib/adminStore";

export default function AdminBookingReportsPage() {
  const [rooms, setRooms] = useState<Villa[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/rooms").then((r) => r.json()),
      fetch("/api/bookings").then((r) => r.json()),
    ]).then(([rData, bData]) => {
      setRooms(rData.rooms || []);
      setBookings(bData.bookings || []);
    });
  }, []);

  const confirmed = bookings.filter((b) => b.status === "confirmed");
  const pending = bookings.filter((b) => b.status === "pending");
  const cancelled = bookings.filter((b) => b.status === "cancelled");

  const revenue = confirmed.reduce((sum, b) => {
    const v = rooms.find((r) => r.slug === b.villaSlug);
    return sum + (v?.price || 20000);
  }, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Booking Reports</h1>
        <p className="text-xs text-slate-500">Revenue and reservation summary</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Confirmed Revenue</p>
          <p className="text-2xl font-extrabold text-[#ff7000] mt-1">
            ₹{revenue.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Confirmed</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">{confirmed.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Pending</p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">{pending.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Cancelled</p>
          <p className="text-2xl font-extrabold text-red-600 mt-1">{cancelled.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="text-sm font-bold text-slate-900">Villa-wise Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 uppercase border-b border-slate-200">
            <tr>
              <th className="px-4 py-3">Villa</th>
              <th className="px-4 py-3">Rate / Night</th>
              <th className="px-4 py-3">Bookings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rooms.map((r) => {
              const count = bookings.filter((b) => b.villaSlug === r.slug).length;
              return (
                <tr key={r.slug} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-800">{r.name}</td>
                  <td className="px-4 py-3 text-slate-600">
                    ₹{r.price.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 font-bold text-[#206bc4]">{count}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
