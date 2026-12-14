"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, X, ExternalLink, Images } from "lucide-react";
import Link from "next/link";
import { getVillaTourSections, type TourSection, type Villa } from "@/data/seedData";

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState<Villa[]>([]);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    location: "Lonavala",
    price: 20000,
    bedrooms: 4,
    maxAdults: 10,
    size: 3500,
    description: "",
    content: "",
    pdfFile: "",
    video: "",
    amenitiesText: "",
    isFeatured: false,
    tourSections: [] as TourSection[],
  });

  const loadRooms = async () => {
    const res = await fetch("/api/rooms");
    const data = await res.json();
    setRooms(data.rooms || []);
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const openCreate = () => {
    setEditingSlug(null);
    setForm({
      name: "",
      location: "Lonavala",
      price: 20000,
      bedrooms: 4,
      maxAdults: 10,
      size: 3500,
      description: "",
      content: "",
      pdfFile: "",
      video: "",
      amenitiesText: "Private Swimming Pool, High speed WiFi, Air Conditioning in All Bedrooms, Dedicated Caretaker",
      isFeatured: false,
      tourSections: [
        {
          title: "Living room",
          subtitle: "Air conditioning · Lounge seating · Sound system",
          images: ["/storage/general/dsc00188.jpg"],
        },
      ],
    });
    setModalOpen(true);
  };

  const openEdit = (v: Villa) => {
    setEditingSlug(v.slug);
    setForm({
      name: v.name,
      location: v.location,
      price: v.price,
      bedrooms: v.bedrooms,
      maxAdults: v.maxAdults,
      size: v.size,
      description: v.description,
      content: v.content,
      pdfFile: v.pdfFile || "",
      video: v.video || "",
      amenitiesText: (v.amenities || []).join(", "),
      isFeatured: v.isFeatured,
      tourSections: getVillaTourSections(v),
    });
    setModalOpen(true);
  };

  const addRoomSection = () => {
    setForm((prev) => ({
      ...prev,
      tourSections: [
        ...prev.tourSections,
        { title: `Bedroom ${prev.tourSections.length}`, subtitle: "", images: [] },
      ],
    }));
  };

  const updateSection = (idx: number, patch: Partial<TourSection>) => {
    setForm((prev) => ({
      ...prev,
      tourSections: prev.tourSections.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const removeSection = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      tourSections: prev.tourSections.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanedSections = form.tourSections
        .filter((s) => s.title.trim())
        .map((s) => ({
          ...s,
          images: s.images.map((u) => u.trim()).filter(Boolean),
        }));
      const flatImages = cleanedSections.flatMap((s) => s.images);
      const parsedAmenities = form.amenitiesText
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean);
      const payload = {
        ...form,
        amenities: parsedAmenities,
        tourSections: cleanedSections,
        ...(flatImages.length > 0 ? { images: flatImages } : {}),
      };

      if (editingSlug) {
        await fetch(`/api/rooms/${editingSlug}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("/api/rooms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      setModalOpen(false);
      await loadRooms();
    } finally {
      setSaving(false);
    }
  };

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
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Create Villa
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by villa name or location..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#206bc4]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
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
                      <span className="font-semibold text-slate-900">{villa.name}</span>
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
                      <button
                        type="button"
                        onClick={() => openEdit(villa)}
                        className="p-1.5 rounded-md border border-slate-200 text-blue-600 hover:bg-blue-50 cursor-pointer"
                        title="Edit & Room Photos"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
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

      {/* Create / Edit Modal with Room-by-Room Villa Tour Editor */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
              <h2 className="text-sm font-bold text-slate-900">
                {editingSlug ? "Edit Villa & Room Photos" : "Create New Villa"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4 text-xs overflow-y-auto flex-1">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Villa Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full h-9 px-3 rounded-lg border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Location *</label>
                  <select
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300"
                  >
                    <option value="Lonavala">Lonavala</option>
                    <option value="Karjat">Karjat</option>
                    <option value="Alibaug">Alibaug</option>
                    <option value="Pawna">Pawna</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Price / Night (₹) *</label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={form.bedrooms}
                    onChange={(e) => setForm({ ...form, bedrooms: Number(e.target.value) })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Max Guests</label>
                  <input
                    type="number"
                    value={form.maxAdults}
                    onChange={(e) => setForm({ ...form, maxAdults: Number(e.target.value) })}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Amenities (comma separated)
                </label>
                <textarea
                  rows={2}
                  value={form.amenitiesText}
                  onChange={(e) => setForm({ ...form, amenitiesText: e.target.value })}
                  placeholder="Private Swimming Pool, High speed WiFi, Smart TV..."
                  className="w-full p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Brochure PDF URL
                  </label>
                  <input
                    type="text"
                    value={form.pdfFile}
                    onChange={(e) => setForm({ ...form, pdfFile: e.target.value })}
                    placeholder="/storage/casa-coco.pdf"
                    className="w-full h-9 px-3 rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Villa Video URL
                  </label>
                  <input
                    type="text"
                    value={form.video}
                    onChange={(e) => setForm({ ...form, video: e.target.value })}
                    placeholder="/storage/img-8679.mp4"
                    className="w-full h-9 px-3 rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              {/* Room-by-Room Villa Tour Section Editor */}
              <div className="pt-3 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Villa Tour — Room-by-Room Photos
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Har room/area (Living room, Bedroom 1, Pool, Bathroom) ke liye alag photos add karein
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addRoomSection}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Room
                  </button>
                </div>

                <div className="space-y-3">
                  {form.tourSections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={sec.title}
                          onChange={(e) => updateSection(idx, { title: e.target.value })}
                          placeholder="Room Name (e.g., Living room, Bedroom 1, Pool)"
                          className="flex-1 h-8 px-2.5 rounded-md border border-slate-300 bg-white font-semibold"
                        />
                        <button
                          type="button"
                          onClick={() => removeSection(idx)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                          title="Remove room section"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <input
                        type="text"
                        value={sec.subtitle || ""}
                        onChange={(e) => updateSection(idx, { subtitle: e.target.value })}
                        placeholder="Details (e.g., King bed · AC · Attached bath)"
                        className="w-full h-8 px-2.5 rounded-md border border-slate-300 bg-white text-[11px]"
                      />

                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 mb-1">
                          Image URLs (ek line me ek URL):
                        </label>
                        <textarea
                          rows={2}
                          value={sec.images.join("\n")}
                          onChange={(e) =>
                            updateSection(idx, {
                              images: e.target.value.split(/\r?\n/),
                            })
                          }
                          placeholder="/storage/general/photo1.jpg"
                          className="w-full p-2 rounded-md border border-slate-300 bg-white font-mono text-[11px]"
                        />
                      </div>

                      {sec.images.filter(Boolean).length > 0 && (
                        <div className="flex gap-1.5 overflow-x-auto pb-1">
                          {sec.images.filter(Boolean).map((img, i) => (
                            <img
                              key={i}
                              src={img}
                              alt={`${sec.title} ${i + 1}`}
                              className="w-12 h-10 rounded object-cover border border-slate-200 shrink-0"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                />
                Featured Villa
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 sticky bottom-0 bg-white">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-lg bg-[#206bc4] text-white font-semibold cursor-pointer"
                >
                  {saving ? "Saving..." : "Save Villa"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
