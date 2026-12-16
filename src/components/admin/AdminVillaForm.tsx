"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Save, ExternalLink, Images } from "lucide-react";
import { getVillaTourSections, type TourSection, type Villa } from "@/data/seedData";
import VillaTourEditor from "@/components/admin/VillaTourEditor";
import { getAmenityEmoji } from "@/lib/amenityEmoji";

interface AdminVillaFormProps {
  initialVilla?: Villa;
}

export default function AdminVillaForm({ initialVilla }: AdminVillaFormProps) {
  const router = useRouter();
  const isEdit = Boolean(initialVilla);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: initialVilla?.name || "",
    location: initialVilla?.location || "Lonavala",
    price: initialVilla?.price || 20000,
    bedrooms: initialVilla?.bedrooms || 4,
    maxAdults: initialVilla?.maxAdults || 10,
    size: initialVilla?.size || 3500,
    description: initialVilla?.description || "",
    content: initialVilla?.content || "",
    pdfFile: initialVilla?.pdfFile || "",
    video: initialVilla?.video || "",
    amenitiesText: (
      initialVilla?.amenities || [
        "Private Swimming Pool",
        "High speed WiFi",
        "Air Conditioning in All Bedrooms",
        "Dedicated Caretaker",
      ]
    ).join(", "),
    isFeatured: initialVilla?.isFeatured || false,
    tourSections: initialVilla
      ? getVillaTourSections(initialVilla)
      : ([
          {
            title: "Living room",
            subtitle: "Air conditioning · Lounge seating · Sound system",
            images: ["/storage/general/dsc00188.jpg"],
          },
        ] as TourSection[]),
  });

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

      if (isEdit && initialVilla) {
        await fetch(`/api/rooms/${initialVilla.slug}`, {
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
      router.push("/admin/rooms");
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const totalPhotos = form.tourSections.reduce(
    (sum, s) => sum + s.images.filter(Boolean).length,
    0
  );

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/rooms"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#206bc4] mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Villas
          </Link>
          <h1 className="text-xl font-bold text-slate-900">
            {isEdit ? `Edit: ${initialVilla?.name}` : "Create New Villa"}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          {isEdit && initialVilla && (
            <Link
              href={`/rooms/${initialVilla.slug}/tour`}
              target="_blank"
              className="flex-1 sm:flex-initial justify-center px-4 py-2.5 sm:py-2 rounded-lg border border-slate-300 bg-white hover:border-[#206bc4] text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Live Tour
            </Link>
          )}
          <button
            type="submit"
            disabled={saving}
            className="hidden sm:inline-flex px-5 py-2 rounded-lg bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-xs font-semibold items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? "Saving..." : "Save Villa"}
          </button>
        </div>
      </div>

      {/* 2-Column Botble Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-8 space-y-5 sm:space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4 text-xs">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Villa Details
            </h2>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Villa Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-300 text-sm sm:text-xs"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Location *</label>
                <select
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-300 text-sm sm:text-xs bg-white"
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
              <label className="block font-semibold text-slate-700 mb-1">Short Description</label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                About This Villa (Full Content)
              </label>
              <textarea
                rows={4}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Amenities (comma separated — emojis auto-assigned)
              </label>
              <textarea
                rows={2}
                value={form.amenitiesText}
                onChange={(e) => setForm({ ...form, amenitiesText: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300"
              />
              {form.amenitiesText.trim() && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {form.amenitiesText
                    .split(",")
                    .map((a) => a.trim())
                    .filter(Boolean)
                    .map((a, idx) => {
                      const emoji = getAmenityEmoji(a);
                      return (
                        <span
                          key={`${a}-${idx}`}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#fff5eb] border border-[#ff7000]/20 text-[11px] font-medium text-slate-800"
                        >
                          {emoji && <span>{emoji}</span>}
                          <span>{a}</span>
                        </span>
                      );
                    })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Brochure PDF URL</label>
                <input
                  type="text"
                  value={form.pdfFile}
                  onChange={(e) => setForm({ ...form, pdfFile: e.target.value })}
                  placeholder="/storage/casa-coco.pdf"
                  className="w-full h-9 px-3 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Villa Video URL</label>
                <input
                  type="text"
                  value={form.video}
                  onChange={(e) => setForm({ ...form, video: e.target.value })}
                  placeholder="/storage/img-8679.mp4"
                  className="w-full h-9 px-3 rounded-lg border border-slate-300"
                />
              </div>
            </div>
          </div>

          {/* Full-Page Villa Tour Drag & Drop Organizer */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 text-xs">
            <VillaTourEditor
              sections={form.tourSections}
              onChange={(tourSections) => setForm({ ...form, tourSections })}
            />
          </div>
        </div>

        {/* Right Sticky Publish Sidebar */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 text-xs">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Publish
            </h2>

            <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
              />
              Featured Villa
            </label>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-[11px] text-slate-600">
              <p className="flex items-center justify-between">
                <span>Room Sections:</span>
                <strong className="text-slate-900">{form.tourSections.length}</strong>
              </p>
              <p className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1">
                  <Images className="w-3.5 h-3.5 text-[#206bc4]" /> Total Tour Photos:
                </span>
                <strong className="text-slate-900">{totalPhotos}</strong>
              </p>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-lg bg-[#206bc4] hover:bg-[#1a5aa8] text-white font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save Villa"}
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Bottom Save Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="text-[11px] text-slate-500">
          <span className="font-bold text-slate-800">{form.tourSections.length}</span> rooms •{" "}
          <span className="font-bold text-slate-800">{totalPhotos}</span> photos
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-[#206bc4] hover:bg-[#1a5aa8] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Villa"}
        </button>
      </div>
    </form>
  );
}
