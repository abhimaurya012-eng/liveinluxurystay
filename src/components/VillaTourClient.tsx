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
  const [orientations, setOrientations] = useState<Record<string, "portrait" | "landscape">>({});

  const allImages = sections.flatMap((s) => s.images);

  const handleImgLoad = (src: string, e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (!naturalWidth || !naturalHeight) return;
    const type: "portrait" | "landscape" =
      naturalHeight > naturalWidth * 1.05 ? "portrait" : "landscape";
    setOrientations((prev) => (prev[src] === type ? prev : { ...prev, [src]: type }));
  };

  const scrollToSection = (idx: number) => {
    setActiveIdx(idx);
    const el = document.getElementById(`tour-section-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator
        .share({ title: `${villa.name} — Villa Tour`, url: window.location.href })
        .catch(() => {});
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
    <div className="min-h-screen bg-white pb-28">
      {/* Sticky Minimal Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link
            href={`/rooms/${villa.slug}`}
            aria-label="Back to Villa"
            className="w-9 h-9 rounded-full border border-neutral-200 hover:border-neutral-900 flex items-center justify-center text-neutral-800 transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <span className="text-sm font-bold text-neutral-900 lg:hidden">Villa Tour</span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-800 hover:text-[#ff7000] cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline underline">Share</span>
            </button>
            <button
              type="button"
              onClick={() => setLiked((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-800 hover:text-[#ff7000] cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 transition ${
                  liked ? "fill-[#ff7000] text-[#ff7000]" : "text-neutral-800"
                }`}
              />
              <span className="hidden sm:inline underline">Save</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {/* Top Overview: Villa Tour Thumbnail Grid (Desktop grid / Mobile scroll) */}
        <h1 className="hidden lg:block text-2xl sm:text-3xl font-bold text-neutral-900 mb-5">
          Villa Tour
        </h1>

        <div className="flex lg:grid lg:grid-cols-7 gap-3 overflow-x-auto lg:overflow-visible pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map((sec, idx) => (
            <button
              key={`${sec.title}-${idx}`}
              type="button"
              onClick={() => scrollToSection(idx)}
              className="shrink-0 w-24 lg:w-auto flex flex-col items-start text-left group cursor-pointer"
            >
              <div
                className={`w-full aspect-[4/3] rounded-xl overflow-hidden border-2 transition ${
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
                className={`mt-1.5 text-xs leading-tight line-clamp-1 ${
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

        {/* Room-by-Room Sections (Sticky Left Title + Orientation-Aware Right Bento Grid) */}
        <div className="mt-8 sm:mt-12 space-y-14">
          {sections.map((sec, sIdx) => (
            <section
              key={`${sec.title}-${sIdx}`}
              id={`tour-section-${sIdx}`}
              className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Sticky Room Title */}
              <div className="lg:col-span-4 lg:sticky lg:top-20">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">
                  {sec.title}
                </h2>
              </div>

              {/* Right Orientation-Aware Bento Photo Grid */}
              <div className="lg:col-span-8 grid grid-cols-2 grid-flow-dense gap-2.5">
                {sec.images.map((img, i) => {
                  const orient = orientations[img];
                  const isPortrait = orient === "portrait";
                  const isWide = !isPortrait && i % 3 === 0;

                  return (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setLightboxImg(img)}
                      className={`relative w-full overflow-hidden rounded-xl bg-neutral-100 cursor-pointer group ${
                        isPortrait
                          ? "row-span-2 h-full min-h-[260px] sm:min-h-[320px]"
                          : isWide
                          ? "col-span-2 aspect-[16/10]"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${sec.title} ${i + 1}`}
                        onLoad={(e) => handleImgLoad(img, e)}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                      />
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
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
