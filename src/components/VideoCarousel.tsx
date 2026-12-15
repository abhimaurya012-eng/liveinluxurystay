"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Play, X } from "lucide-react";
import AutoHorizontalSlider from "@/components/AutoHorizontalSlider";
import { REEL_VIDEOS } from "@/data/seedData";

export default function VideoCarousel() {
  const [activeVideo, setActiveVideo] = useState<{
    id: number;
    title: string;
    src: string;
  } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  return (
    <>
      <AutoHorizontalSlider
        eyebrow="Villa Walkthroughs"
        title="Experience The Vibe"
        bgClass="bg-[#f7f5f1]"
      >
        {REEL_VIDEOS.map((vid) => (
          <button
            key={vid.id}
            type="button"
            onClick={() => setActiveVideo(vid)}
            className="shrink-0 w-[68%] sm:w-[38%] lg:w-[23.5%] snap-start rounded-2xl overflow-hidden bg-black shadow-md relative aspect-[9/15] group cursor-pointer text-left"
          >
            <video
              src={vid.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25 pointer-events-none" />

            <div className="pointer-events-none absolute top-3 left-3 right-3">
              <span className="inline-block px-3 py-1 rounded-full bg-black/60 text-white text-xs font-medium backdrop-blur-sm">
                {vid.title}
              </span>
            </div>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="w-11 h-11 rounded-full bg-[#ff7000]/90 group-hover:scale-110 text-white flex items-center justify-center shadow-lg transition">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </span>
            </div>
          </button>
        ))}
      </AutoHorizontalSlider>

      {/* Video Popup Modal */}
      {mounted &&
        activeVideo &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveVideo(null);
            }}
          >
            <div className="relative w-full max-w-sm sm:max-w-md bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/15">
              <div className="absolute top-3 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-black/65 text-white text-xs font-semibold backdrop-blur-sm">
                  {activeVideo.title}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close Video"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-white/90 hover:bg-[#ff7000] text-neutral-900 hover:text-white flex items-center justify-center shadow-md transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[82vh] object-contain bg-black"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
