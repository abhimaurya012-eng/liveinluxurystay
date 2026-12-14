"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/seedData";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative h-[85vh] min-h-[540px] w-full overflow-hidden bg-neutral-900">
      {HERO_SLIDES.map((item, idx) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
        </div>
      ))}

      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center text-white">
        <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#ff7000] font-semibold mb-3">
          Live In Luxury
        </span>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold max-w-3xl leading-tight">
          {slide.title}
        </h1>
        <p className="mt-4 text-sm sm:text-lg text-neutral-200 max-w-2xl">
          {slide.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={slide.ctaHref}
            className="px-8 py-3.5 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white font-semibold text-sm uppercase tracking-wider transition shadow-lg"
          >
            {slide.ctaLabel}
          </Link>
          <Link
            href="/contact-us"
            className="px-8 py-3.5 rounded-full border-2 border-white/80 hover:border-[#ff7000] hover:bg-[#ff7000] text-white font-semibold text-sm uppercase tracking-wider transition"
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* Controls */}
      <button
        type="button"
        onClick={() =>
          setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
        }
        aria-label="Previous Slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-[#ff7000] text-white flex items-center justify-center transition cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length)}
        aria-label="Next Slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-[#ff7000] text-white flex items-center justify-center transition cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              idx === current ? "w-8 bg-[#ff7000]" : "w-2.5 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
