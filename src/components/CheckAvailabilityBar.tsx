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
  const [adults, setAdults] = useState(4);
  const [kids, setKids] = useState(0);
  const [kidAges, setKidAges] = useState<number[]>([]);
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

  const updateKidsCount = (nextCount: number) => {
    const clamped = Math.max(0, Math.min(10, nextCount));
    setKids(clamped);
    setKidAges((prev) => {
      if (clamped > prev.length) {
        return [...prev, ...Array(clamped - prev.length).fill(5)];
      }
      return prev.slice(0, clamped);
    });
  };

  const navigateWithFilters = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    const totalGuests = mobileModalOpen ? adults + kids : guests;
    if (totalGuests) params.set("guests", String(totalGuests));
    if (mobileModalOpen) {
      params.set("adults", String(adults));
      if (kids > 0) {
        params.set("kids", String(kids));
        params.set("kidAges", kidAges.join(","));
      }
    }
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
    setAdults(4);
    setKids(0);
    setKidAges([]);
  };

  const selectedLocationLabel =
    PLACES.find((p) => p.slug === location)?.name || "Anywhere";

  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto px-1 sm:px-4">
      {/* Desktop Search Bar */}
      <form
        onSubmit={handleSubmit}
        className="hidden lg:grid bg-white rounded-2xl shadow-md border border-[#d7cfc8]/60 p-3 grid-cols-5 gap-3 items-end"
      >
        <div>
          <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
            <MapPin className="w-3.5 h-3.5 text-[#ff7000]" />
            Location
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full h-9 px-3 rounded-lg border border-[#d7cfc8] text-xs text-neutral-800 focus:outline-none focus:border-[#ff7000]"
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
          <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
            <Calendar className="w-3.5 h-3.5 text-[#ff7000]" />
            Check In
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full h-9 px-3 rounded-lg border border-[#d7cfc8] text-xs text-neutral-800 focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
            <Calendar className="w-3.5 h-3.5 text-[#ff7000]" />
            Check Out
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full h-9 px-3 rounded-lg border border-[#d7cfc8] text-xs text-neutral-800 focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1">
            <Users className="w-3.5 h-3.5 text-[#ff7000]" />
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full h-9 px-3 rounded-lg border border-[#d7cfc8] text-xs text-neutral-800 focus:outline-none focus:border-[#ff7000]"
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
          className="h-9 px-5 rounded-lg bg-[#ff7000] hover:bg-[#e66500] text-white font-semibold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <Search className="w-4 h-4" />
          Check Availability
        </button>
      </form>

      {/* Mobile Compact Search Trigger */}
      <button
        type="button"
        onClick={() => setMobileModalOpen(true)}
        className="lg:hidden w-full bg-white rounded-full shadow-sm border border-neutral-200 px-3.5 py-2 flex items-center justify-between gap-2.5 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Search className="w-4 h-4 text-[#ff7000] shrink-0" />
          <p className="text-xs font-semibold text-neutral-800 truncate">
            {location ? `Villas in ${selectedLocationLabel}` : "Start your villa search"}
          </p>
        </div>
        <span className="w-7 h-7 rounded-full border border-neutral-200 bg-white flex items-center justify-center shrink-0 text-neutral-700">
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
                  <div className="min-w-0">
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#ff7000]" />
                      Check In
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="block w-full min-w-0 max-w-full box-border appearance-none bg-white h-11 px-3 rounded-xl border border-[#d7cfc8] text-xs text-neutral-800 focus:outline-none focus:border-[#ff7000] [&::-webkit-date-and-time-value]:text-left"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#ff7000]" />
                      Check Out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="block w-full min-w-0 max-w-full box-border appearance-none bg-white h-11 px-3 rounded-xl border border-[#d7cfc8] text-xs text-neutral-800 focus:outline-none focus:border-[#ff7000] [&::-webkit-date-and-time-value]:text-left"
                    />
                  </div>
                </div>

                {/* Adults & Kids Steppers + Kid Ages */}
                <div className="space-y-3 p-3.5 rounded-xl bg-[#f7f5f1] border border-[#d7cfc8]/50">
                  {/* Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#ff7000]" />
                        Adults
                      </p>
                      <p className="text-[11px] text-neutral-500">Above 10 yrs</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.max(1, a - 1))}
                        aria-label="Decrease adults"
                        className="w-8 h-8 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-bold w-6 text-center">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.min(25, a + 1))}
                        aria-label="Increase adults"
                        className="w-8 h-8 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="border-t border-[#d7cfc8]/50 pt-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-neutral-900">Kids</p>
                      <p className="text-[11px] text-neutral-500">Between 6–10 yrs</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateKidsCount(kids - 1)}
                        aria-label="Decrease kids"
                        className="w-8 h-8 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-bold w-6 text-center">{kids}</span>
                      <button
                        type="button"
                        onClick={() => updateKidsCount(kids + 1)}
                        aria-label="Increase kids"
                        className="w-8 h-8 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Dynamic Kid Age Selectors */}
                  {kids > 0 && (
                    <div className="border-t border-[#d7cfc8]/50 pt-3 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                        Select Kid{kids > 1 ? "s" : ""} Age
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {kidAges.map((age, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 bg-white rounded-xl border border-[#d7cfc8] px-2.5 py-1.5"
                          >
                            <span className="text-[11px] font-semibold text-neutral-700 shrink-0">
                              Kid {idx + 1}
                            </span>
                            <select
                              value={age}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                setKidAges((prev) =>
                                  prev.map((a, i) => (i === idx ? val : a))
                                );
                              }}
                              className="text-xs font-bold text-[#ff7000] bg-transparent focus:outline-none cursor-pointer"
                            >
                              <option value={0}>&lt; 1 yr</option>
                              {Array.from({ length: 12 }, (_, y) => y + 1).map((yr) => (
                                <option key={yr} value={yr}>
                                  {yr} {yr === 1 ? "yr" : "yrs"}
                                </option>
                              ))}
                            </select>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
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
