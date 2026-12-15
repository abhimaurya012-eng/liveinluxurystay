"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AutoHorizontalSliderProps {
  eyebrow: string;
  title: string;
  dark?: boolean;
  bgClass?: string;
  bottomSlot?: React.ReactNode;
  children: React.ReactNode;
}

export default function AutoHorizontalSlider({
  eyebrow,
  title,
  dark = false,
  bgClass = "bg-white",
  bottomSlot,
  children,
}: AutoHorizontalSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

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

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      slideBy("right");
    }, 2000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      className={`py-8 sm:py-12 ${bgClass}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-center mb-5 sm:mb-7">
          <div className="text-center">
            <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#ff7000]">
              {eyebrow}
            </span>
            <h2
              className={`text-xl sm:text-3xl lg:text-4xl font-extrabold mt-1 sm:mt-1.5 ${
                dark ? "text-white" : "text-neutral-900"
              }`}
            >
              {title}
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2 absolute right-0">
            <button
              type="button"
              onClick={() => slideBy("left")}
              aria-label={`Previous ${title}`}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
                dark
                  ? "border-[#ff7000]/50 bg-white/10 hover:bg-[#ff7000] hover:border-[#ff7000] text-white"
                  : "border-[#ff7000]/40 bg-white hover:bg-[#ff7000] hover:text-white text-[#ff7000]"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slideBy("right")}
              aria-label={`Next ${title}`}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
                dark
                  ? "border-[#ff7000]/50 bg-white/10 hover:bg-[#ff7000] hover:border-[#ff7000] text-white"
                  : "border-[#ff7000]/40 bg-white hover:bg-[#ff7000] hover:text-white text-[#ff7000]"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </div>

        {bottomSlot && <div className="mt-6 flex justify-center">{bottomSlot}</div>}
      </div>
    </section>
  );
}
