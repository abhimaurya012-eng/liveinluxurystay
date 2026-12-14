"use client";

import { useEffect, useState } from "react";
import { Check, XCircle, Trash2 } from "lucide-react";
import type { BookingRecord } from "@/lib/adminStore";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [filter, setFilter] = useState<string>("all");

  const load = async () => {
    const res = await fetch("/api/bookings");
    const data = await res.json();
    setBookings(data.bookings || []);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: "pending" | "confirmed" | "cancelled") => {
    await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this booking?")) return;
    await fetch(`/api/bookings/${id}`, { method: "DELETE" });
    await load();
  };

  const filtered =
    filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Bookings ({bookings.length})</h1>
          <p className="text-xs text-slate-500">Confirm, cancel, or review guest reservations</p>
        </div>
        <div className="flex items-center gap-2">
          {["all", "pending", "confirmed", "cancelled"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                filter === s
                  ? "bg-[#206bc4] text-white"
                  : "bg-white border border-slate-200 text-slate-600"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Villa</th>
                <th className="px-4 py-3">Check-In / Out</th>
                <th className="px-4 py-3">Guests</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((b) => (
                <tr key={b._id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{b.name}</p>
                    <p className="text-[11px] text-slate-500">{b.phone} • {b.email}</p>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700">{b.villaName}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {b.checkIn} → {b.checkOut}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{b.guests}</td>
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
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {b.status !== "confirmed" && (
                        <button
                          type="button"
                          onClick={() => updateStatus(b._id, "confirmed")}
                          className="p-1.5 rounded-md border border-emerald-200 text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                          title="Confirm"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {b.status !== "cancelled" && (
                        <button
                          type="button"
                          onClick={() => updateStatus(b._id, "cancelled")}
                          className="p-1.5 rounded-md border border-amber-200 text-amber-700 hover:bg-amber-50 cursor-pointer"
                          title="Cancel"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => remove(b._id)}
                        className="p-1.5 rounded-md border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
