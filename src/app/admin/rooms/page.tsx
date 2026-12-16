"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, ExternalLink, Images } from "lucide-react";
import Link from "next/link";
import type { Villa } from "@/data/seedData";

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState<Villa[]>([]);
  const [query, setQuery] = useState("");

  const loadRooms = async () => {
    const res = await fetch("/api/rooms");
    const data = await res.json();
    setRooms(data.rooms || []);
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const handleDelete = async (slug: string) => {
    if (!confirm("Delete this villa?")) return;
    await fetch(`/api/rooms/${slug}`, { method: "DELETE" });
    await loadRooms();
  };

  const filtered = rooms.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Villas / Rooms ({rooms.length})</h1>
          <p className="text-xs text-slate-500">
            Manage villa listings, pricing, and room-by-room Villa Tour photos
          </p>
        </div>
        <Link
          href="/admin/rooms/create"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-lg bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-xs font-semibold w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" /> Create Villa
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-3 sm:p-4 border-b border-slate-200 flex items-center gap-3">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 sm:top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by villa name or location..."
              className="w-full h-10 sm:h-9 pl-9 pr-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#206bc4]"
            />
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-slate-100">
          {filtered.map((villa) => (
            <div key={villa.slug} className="p-3.5 space-y-3">
              <div className="flex items-start gap-3">
                <Link href={`/admin/rooms/${villa.slug}`} className="shrink-0">
                  <img
                    src={villa.images[0]}
                    alt={villa.name}
                    className="w-20 h-16 rounded-lg object-cover bg-slate-100"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/admin/rooms/${villa.slug}`}
                    className="font-bold text-sm text-slate-900 hover:text-[#206bc4] line-clamp-1"
                  >
                    {villa.name}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {villa.location} • {villa.bedrooms} BHK • {villa.maxAdults} Guests
                  </p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-sm font-extrabold text-[#ff7000]">
                      ₹{villa.price.toLocaleString("en-IN")}
                      <span className="text-[10px] font-normal text-slate-500"> / night</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#206bc4]">
                      <Images className="w-3.5 h-3.5" />
                      {villa.images.length} photos
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/rooms/${villa.slug}`}
                  className="flex-1 h-9 rounded-lg bg-[#206bc4] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit &amp; Photos
                </Link>
                <Link
                  href={`/rooms/${villa.slug}/tour`}
                  target="_blank"
                  className="h-9 px-3 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1"
                >
                  Tour
                </Link>
                <Link
                  href={`/rooms/${villa.slug}`}
                  target="_blank"
                  className="h-9 w-9 rounded-lg border border-slate-200 text-slate-600 inline-flex items-center justify-center"
                  title="View on site"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(villa.slug)}
                  className="h-9 w-9 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 inline-flex items-center justify-center cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Villa</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Price / Night</th>
                <th className="px-4 py-3">Specs</th>
                <th className="px-4 py-3">Tour</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((villa) => (
                <tr key={villa.slug} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={villa.images[0]}
                        alt={villa.name}
                        className="w-12 h-9 rounded-md object-cover bg-slate-100 shrink-0"
                      />
                      <Link
                        href={`/admin/rooms/${villa.slug}`}
                        className="font-semibold text-slate-900 hover:text-[#206bc4]"
                      >
                        {villa.name}
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{villa.location}</td>
                  <td className="px-4 py-3 font-bold text-[#ff7000]">
                    ₹{villa.price.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {villa.bedrooms} BHK • {villa.maxAdults} Guests
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/rooms/${villa.slug}/tour`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#206bc4] hover:underline"
                    >
                      <Images className="w-3.5 h-3.5" />
                      {villa.images.length} photos
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/rooms/${villa.slug}`}
                        target="_blank"
                        className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:text-[#206bc4]"
                        title="View on site"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`/admin/rooms/${villa.slug}`}
                        className="p-1.5 rounded-md border border-slate-200 text-blue-600 hover:bg-blue-50"
                        title="Edit & Room Photos"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(villa.slug)}
                        className="p-1.5 rounded-md border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
