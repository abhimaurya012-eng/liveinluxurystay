"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/wishlist";

interface WishlistHeartButtonProps {
  slug: string;
  className?: string;
}

export default function WishlistHeartButton({
  slug,
  className = "absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-xs flex items-center justify-center cursor-pointer transition",
}: WishlistHeartButtonProps) {
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(slug);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      title={saved ? "Saved in Wishlist" : "Save to Wishlist"}
      className={className}
    >
      <Heart
        className={`w-4 h-4 transition ${
          saved
            ? "fill-[#ff7000] text-[#ff7000] scale-110"
            : "fill-black/30 text-white"
        }`}
      />
    </button>
  );
}
