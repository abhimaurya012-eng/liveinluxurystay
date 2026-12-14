"use client";

import AutoHorizontalSlider from "@/components/AutoHorizontalSlider";
import { REEL_VIDEOS } from "@/data/seedData";

export default function VideoCarousel() {
  return (
    <AutoHorizontalSlider
      eyebrow="Villa Walkthroughs"
      title="Experience The Vibe"
      bgClass="bg-[#f7f5f1]"
    >
      {REEL_VIDEOS.map((vid) => (
        <div
          key={vid.id}
          className="shrink-0 w-[68%] sm:w-[38%] lg:w-[23.5%] snap-start rounded-2xl overflow-hidden bg-black shadow-md relative aspect-[9/15]"
        >
          <video
            src={vid.src}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute top-3 left-3 right-3">
            <span className="inline-block px-3 py-1 rounded-full bg-black/60 text-white text-xs font-medium backdrop-blur-sm">
              {vid.title}
            </span>
          </div>
        </div>
      ))}
    </AutoHorizontalSlider>
  );
}
