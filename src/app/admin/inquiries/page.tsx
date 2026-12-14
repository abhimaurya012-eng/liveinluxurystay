"use client";

import { useEffect, useState } from "react";
import { Trash2, Mail, Phone } from "lucide-react";
import type { InquiryRecord } from "@/lib/adminStore";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [filter, setFilter] = useState<"all" | "contact" | "partner">("all");

  const load = async () => {
    const res = await fetch("/api/inquiries");
    const data = await res.json();
    setInquiries(data.inquiries || []);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    await load();
  };

  const filtered =
    filter === "all" ? inquiries : inquiries.filter((i) => i.type === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Inquiries &amp; Partner Leads ({inquiries.length})
          </h1>
          <p className="text-xs text-slate-500">
            Messages from Contact Us and List Your Property forms
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(["all", "contact", "partner"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                filter === t
                  ? "bg-[#206bc4] text-white"
                  : "bg-white border border-slate-200 text-slate-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {filtered.map((item) => (
          <div
            key={item._id}
            className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-bold text-slate-900">{item.name}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    item.type === "partner"
                      ? "bg-orange-100 text-[#ff7000]"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {item.type}
                </span>
                {item.subject && (
                  <span className="text-xs font-medium text-slate-500">• {item.subject}</span>
                )}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{item.message}</p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" /> {item.email}
                </span>
                {item.phone && (
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" /> {item.phone}
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => remove(item._id)}
              className="p-2 rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 self-start sm:self-center cursor-pointer"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="p-8 text-center text-xs text-slate-400">No inquiries found.</p>
        )}
      </div>
    </div>
  );
}
