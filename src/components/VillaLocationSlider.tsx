"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  ArrowRight,
  MapPin,
  Star,
  ChevronLeft,
  ChevronRight,
  Images,
  BedDouble,
  Users,
} from "lucide-react";
import type { Villa } from "@/data/seedData";

interface VillaLocationSliderProps {
  locationName: string;
  locationSlug: string;
  villas: Villa[];
}

export default function VillaLocationSlider({
  locationName,
  locationSlug,
  villas,
}: VillaLocationSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const slideBy = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = window.innerWidth >= 640 ? 20 : 16;
    const step = firstCard ? firstCard.offsetWidth + gap : 280;
    if (direction === "right") {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 16) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (el.scrollLeft <= 16) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  if (villas.length === 0) return null;

  return (
    <div className="mb-10 last:mb-0">
      {/* Manual Slider Arrows */}
      <div className="flex items-center justify-end gap-2 mb-4">
        <button
          type="button"
          onClick={() => slideBy("left")}
          aria-label={`Previous ${locationName} Villas`}
          className="w-8 h-8 rounded-full border border-[#d7cfc8] bg-white hover:border-[#ff7000] hover:text-[#ff7000] text-neutral-800 flex items-center justify-center transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => slideBy("right")}
          aria-label={`Next ${locationName} Villas`}
          className="w-8 h-8 rounded-full border border-[#d7cfc8] bg-white hover:border-[#ff7000] hover:text-[#ff7000] text-neutral-800 flex items-center justify-center transition cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Single-Row Horizontal Slider */}
      <div
        ref={trackRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {villas.map((villa) => (
          <Link
            key={villa.slug}
            href={`/rooms/${villa.slug}`}
            className="group shrink-0 w-[72%] sm:w-[45%] lg:w-[28.5%] snap-start bg-white rounded-2xl overflow-hidden border border-neutral-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            {/* Clean 4:3 Image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
              <img
                src={villa.images[0]}
                alt={villa.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 text-neutral-900 text-[11px] font-semibold flex items-center gap-1 shadow-xs">
                <MapPin className="w-3 h-3 text-[#ff7000]" />
                {villa.location}
              </span>
              <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-xs text-white text-[10px] font-medium flex items-center gap-1">
                <Images className="w-3 h-3" />
                {villa.images.length}
              </span>
            </div>

            {/* Rich, Aligned Card Body */}
            <div className="p-3.5 sm:p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm sm:text-base font-bold text-neutral-900 group-hover:text-[#ff7000] transition truncate">
                  {villa.name}
                </h4>
                <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-neutral-800 shrink-0">
                  <Star className="w-3.5 h-3.5 fill-[#ff7000] text-[#ff7000]" />
                  4.9
                </span>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-neutral-600 font-medium">
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="w-3.5 h-3.5 text-[#ff7000]" />
                  {villa.bedrooms} BHK • {villa.beds} Beds
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#ff7000]" />
                  {villa.maxAdults} Guests
                </span>
              </div>

              {/* Top 3 Real Amenity Pills */}
              <div className="flex flex-wrap gap-1.5">
                {villa.amenities.slice(0, 3).map((am) => (
                  <span
                    key={am}
                    className="px-2 py-0.5 rounded-md bg-[#faf7f2] border border-[#d7cfc8]/40 text-[10px] font-medium text-neutral-700 truncate max-w-[115px]"
                  >
                    {am}
                  </span>
                ))}
              </div>

              <div className="pt-2.5 mt-0.5 border-t border-neutral-100 flex items-center justify-between gap-2">
                <div className="leading-none whitespace-nowrap">
                  <span className="text-sm sm:text-base font-extrabold text-[#ff7000]">
                    ₹{villa.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-neutral-500"> /night</span>
                </div>
                <span className="px-3 py-1.5 rounded-full bg-[#222222] group-hover:bg-[#ff7000] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-colors shrink-0 whitespace-nowrap">
                  Book Now
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
