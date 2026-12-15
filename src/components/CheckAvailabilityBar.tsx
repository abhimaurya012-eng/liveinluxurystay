"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Calendar, MapPin, Users, Search, X, SlidersHorizontal, Minus, Plus } from "lucide-react";
import { PLACES } from "@/data/seedData";

export default function CheckAvailabilityBar() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(4);
  const [mobileModalOpen, setMobileModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mobileModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileModalOpen]);

  const navigateWithFilters = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", String(guests));
    setMobileModalOpen(false);
    router.push(`/rooms?${params.toString()}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateWithFilters();
  };

  const handleClear = () => {
    setLocation("");
    setCheckIn("");
    setCheckOut("");
    setGuests(4);
  };

  const selectedLocationLabel =
    PLACES.find((p) => p.slug === location)?.name || "Anywhere";

  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
      {/* Desktop Search Bar */}
      <form
        onSubmit={handleSubmit}
        className="hidden lg:grid bg-white rounded-2xl shadow-xl border border-[#d7cfc8]/50 p-5 grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#ff7000]" />
            Location
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#d7cfc8] text-sm text-neutral-800 focus:outline-none focus:border-[#ff7000]"
          >
            <option value="">All Locations</option>
            {PLACES.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#ff7000]" />
            Check In
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#d7cfc8] text-sm text-neutral-800 focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#ff7000]" />
            Check Out
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#d7cfc8] text-sm text-neutral-800 focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
            <Users className="w-3.5 h-3.5 text-[#ff7000]" />
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full h-11 px-3 rounded-lg border border-[#d7cfc8] text-sm text-neutral-800 focus:outline-none focus:border-[#ff7000]"
          >
            {[2, 4, 6, 8, 10, 12, 15].map((n) => (
              <option key={n} value={n}>
                {n} Guests
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="h-11 px-6 rounded-lg bg-[#ff7000] hover:bg-[#e66500] text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <Search className="w-4 h-4" />
          Check Availability
        </button>
      </form>

      {/* Mobile Compact Search Trigger */}
      <button
        type="button"
        onClick={() => setMobileModalOpen(true)}
        className="lg:hidden w-full bg-white rounded-full shadow-md border border-neutral-200 px-3.5 py-2 flex items-center justify-between gap-2.5 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Search className="w-4 h-4 text-[#ff7000] shrink-0" />
          <p className="text-xs sm:text-sm font-semibold text-neutral-800 truncate">
            {location ? `Villas in ${selectedLocationLabel}` : "Start your villa search"}
          </p>
        </div>
        <span className="w-7 h-7 rounded-full border border-neutral-200 flex items-center justify-center shrink-0 text-neutral-700">
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </span>
      </button>

      {/* Mobile Pop-up Modal (Centered + Scroll Locked) */}
      {mounted &&
        mobileModalOpen &&
        createPortal(
          <div
            className="lg:hidden fixed inset-0 z-[9999] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 touch-none"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileModalOpen(false);
            }}
          >
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden touch-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
                <h3 className="text-base font-bold text-neutral-900">Search Luxury Villas</h3>
                <button
                  type="button"
                  onClick={() => setMobileModalOpen(false)}
                  aria-label="Close Search"
                  className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleSubmit} className="p-5 space-y-5 max-h-[78vh] overflow-y-auto">
                {/* Location Category Pills */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ff7000]" />
                    Where to?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setLocation("")}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition ${location === ""
                        ? "bg-[#ff7000] text-white border-[#ff7000]"
                        : "bg-white text-neutral-700 border-neutral-200"
                        }`}
                    >
                      All Locations
                    </button>
                    {PLACES.map((p) => (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => setLocation(p.slug)}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition ${location === p.slug
                          ? "bg-[#ff7000] text-white border-[#ff7000]"
                          : "bg-white text-neutral-700 border-neutral-200"
                          }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#ff7000]" />
                      Check In
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[#d7cfc8] text-xs text-neutral-800 focus:outline-none focus:border-[#ff7000]"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#ff7000]" />
                      Check Out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[#d7cfc8] text-xs text-neutral-800 focus:outline-none focus:border-[#ff7000]"
                    />
                  </div>
                </div>

                {/* Guests Stepper */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#f7f5f1] border border-[#d7cfc8]/50">
                  <div>
                    <p className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#ff7000]" />
                      Guests
                    </p>
                    <p className="text-xs text-neutral-500">Adults &amp; children</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      aria-label="Decrease guests"
                      className="w-8 h-8 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-bold w-6 text-center">{guests}</span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(20, g + 1))}
                      aria-label="Increase guests"
                      className="w-8 h-8 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="pt-2 flex items-center justify-between gap-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="text-xs font-semibold underline text-neutral-600"
                  >
                    Clear all
                  </button>
                  <button
                    type="submit"
                    className="flex-1 h-11 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                  >
                    <Search className="w-4 h-4" />
                    Search Villas
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
