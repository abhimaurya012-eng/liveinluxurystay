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
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {["all", "pending", "confirmed", "cancelled"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer shrink-0 ${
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
        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-slate-100">
          {filtered.map((b) => (
            <div key={b._id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-sm text-slate-900">{b.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {b.phone} • {b.email}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize shrink-0 ${
                    b.status === "confirmed"
                      ? "bg-emerald-100 text-emerald-800"
                      : b.status === "cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {b.status}
                </span>
              </div>
              <div className="text-xs text-slate-700 font-medium">{b.villaName}</div>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>
                  {b.checkIn} → {b.checkOut}
                </span>
                <span>{b.guests} Guests</span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                {b.status !== "confirmed" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(b._id, "confirmed")}
                    className="flex-1 h-9 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Confirm
                  </button>
                )}
                {b.status !== "cancelled" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(b._id, "cancelled")}
                    className="flex-1 h-9 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(b._id)}
                  className="h-9 w-9 rounded-lg border border-slate-200 text-red-600 inline-flex items-center justify-center cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="p-8 text-center text-xs text-slate-400">No bookings found.</p>
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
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
