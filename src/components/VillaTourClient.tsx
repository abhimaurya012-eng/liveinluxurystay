"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Share2, Heart, X, ChevronLeft, ChevronRight } from "lucide-react";
import type { TourSection, Villa } from "@/data/seedData";

interface VillaTourClientProps {
  villa: Villa;
  sections: TourSection[];
}

export default function VillaTourClient({ villa, sections }: VillaTourClientProps) {
  const [liked, setLiked] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const allImages = sections.flatMap((s) => s.images);

  const scrollToSection = (idx: number) => {
    setActiveIdx(idx);
    const el = document.getElementById(`tour-section-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `${villa.name} — Villa Tour`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(window.location.href).catch(() => {});
      alert("Villa Tour link copied!");
    }
  };

  const stepLightbox = (dir: -1 | 1) => {
    if (!lightboxImg) return;
    const idx = allImages.indexOf(lightboxImg);
    if (idx === -1) return;
    const next = (idx + dir + allImages.length) % allImages.length;
    setLightboxImg(allImages[next]);
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-neutral-100">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link
            href={`/rooms/${villa.slug}`}
            aria-label="Back to Villa"
            className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <h1 className="text-base font-bold text-neutral-900">Villa Tour</h1>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share"
              className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setLiked((v) => !v)}
              aria-label="Save Villa"
              className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 transition ${
                  liked ? "fill-[#ff7000] text-[#ff7000]" : "text-neutral-800"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Room Thumbnail Strip */}
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-start gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map((sec, idx) => (
            <button
              key={`${sec.title}-${idx}`}
              type="button"
              onClick={() => scrollToSection(idx)}
              className="shrink-0 flex flex-col items-start text-left group cursor-pointer w-20"
            >
              <div
                className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition ${
                  activeIdx === idx
                    ? "border-neutral-900 shadow-xs"
                    : "border-transparent opacity-85 group-hover:opacity-100"
                }`}
              >
                <img
                  src={sec.images[0]}
                  alt={sec.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className={`mt-1.5 text-[11px] leading-tight line-clamp-1 ${
                  activeIdx === idx
                    ? "font-bold text-neutral-900"
                    : "font-medium text-neutral-600"
                }`}
              >
                {sec.title}
              </span>
            </button>
          ))}
        </div>
      </header>

      {/* Room-by-Room Photo Sections */}
      <div className="max-w-4xl mx-auto px-4 pt-6 space-y-10">
        {sections.map((sec, sIdx) => (
          <section
            key={`${sec.title}-${sIdx}`}
            id={`tour-section-${sIdx}`}
            className="scroll-mt-40"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">
              {sec.title}
            </h2>
            {sec.subtitle && (
              <p className="text-xs sm:text-sm text-neutral-500 mt-1">{sec.subtitle}</p>
            )}

            {/* Alternating 1-wide + 2-column Airbnb Collage Grid */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {sec.images.map((img, i) => {
                const isWide = i % 3 === 0;
                return (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setLightboxImg(img)}
                    className={`relative overflow-hidden rounded-xl bg-neutral-100 cursor-pointer group ${
                      isWide ? "col-span-2 aspect-[16/10]" : "aspect-square"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${sec.title} ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                    />
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Floating Bottom Check Availability Pill */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <Link
          href={`/rooms/${villa.slug}#book-villa`}
          className="px-7 py-3.5 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white text-sm font-bold shadow-xl shadow-orange-500/30 transition inline-flex items-center justify-center whitespace-nowrap"
        >
          Check availability
        </Link>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepLightbox(-1);
            }}
            className="absolute left-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt="Villa preview"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepLightbox(1);
            }}
            className="absolute right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
