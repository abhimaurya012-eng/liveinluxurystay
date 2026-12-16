"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { getAmenityEmoji } from "@/lib/amenityEmoji";

const INITIAL = [
  "Private Swimming Pool",
  "High-Speed Wi-Fi",
  "Air Conditioning",
  "Caretaker & Housekeeping",
  "Music System",
  "Private Parking",
  "Outdoor Lawn",
  "Smart TV",
  "Bonfire Area",
  "Equipped Kitchen",
];

export default function AdminAmenitiesPage() {
  const [items, setItems] = useState(INITIAL);
  const [newItem, setNewItem] = useState("");

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    setItems((prev) => [...prev, newItem.trim()]);
    setNewItem("");
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Amenities</h1>
        <p className="text-xs text-slate-500">Manage standard amenities shown on villa pages</p>
      </div>

      <form onSubmit={add} className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add new amenity (e.g., Indoor Games)..."
          className="flex-1 h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs"
        />
        <button
          type="submit"
          className="px-4 h-10 rounded-lg bg-[#206bc4] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {items.map((item, idx) => {
          const emoji = getAmenityEmoji(item);
          return (
            <div key={`${item}-${idx}`} className="px-4 py-3 flex items-center justify-between text-xs">
              <span className="flex items-center gap-2.5 font-medium text-slate-800">
                <span className="w-7 h-7 rounded-lg bg-[#fff5eb] flex items-center justify-center text-sm shrink-0">
                  {emoji || "✨"}
                </span>
                {item}
              </span>
              <button
                type="button"
                onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                className="text-red-500 hover:text-red-700 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
