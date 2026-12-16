"use client";

import Link from "next/link";
import { X, Trash2, ShoppingBag, MapPin } from "lucide-react";
import { VILLAS, CONTACT_INFO } from "@/data/seedData";
import { useWishlist } from "@/lib/wishlist";
import WhatsAppIcon from "@/components/WhatsAppIcon";

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function WishlistDrawer({ open, onClose }: WishlistDrawerProps) {
  const { slugs, remove, clear } = useWishlist();

  if (!open) return null;

  const savedVillas = VILLAS.filter((v) => slugs.includes(v.slug));

  const whatsappText =
    savedVillas.length > 0
      ? `Hi Live In Luxury! Here are the villas I shortlisted:\n\n${savedVillas
          .map(
            (v, idx) =>
              `${idx + 1}. ${v.name} (${v.location}) — ₹${v.price.toLocaleString("en-IN")}/night`
          )
          .join("\n")}\n\nPlease share availability & best rates.`
      : "";

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#fff5eb] text-[#ff7000] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-base font-bold text-neutral-900">
                Your Wishlist ({savedVillas.length})
              </h2>
              <p className="text-[11px] text-neutral-500">
                Saved on this browser • No login required
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-2 rounded-full hover:bg-neutral-100 text-neutral-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Saved Villas List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedVillas.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12">
              <div className="w-14 h-14 rounded-full bg-[#fff5eb] text-[#ff7000] flex items-center justify-center mb-3">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="text-sm font-bold text-neutral-900">
                Your wishlist is empty
              </p>
              <p className="text-xs text-neutral-500 mt-1 max-w-xs">
                Tap the heart icon on any villa to shortlist your favourite stays here.
              </p>
              <Link
                href="/rooms"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#ff7000] text-white text-xs font-bold uppercase tracking-wider"
              >
                Explore Villas
              </Link>
            </div>
          ) : (
            savedVillas.map((villa) => (
              <div
                key={villa.slug}
                className="flex gap-3 p-2.5 rounded-2xl border border-neutral-200/80 bg-white hover:border-[#ff7000]/50 transition"
              >
                <Link
                  href={`/rooms/${villa.slug}`}
                  onClick={onClose}
                  className="w-24 h-20 rounded-xl overflow-hidden bg-neutral-100 shrink-0"
                >
                  <img
                    src={villa.images[0]}
                    alt={villa.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <Link
                      href={`/rooms/${villa.slug}`}
                      onClick={onClose}
                      className="text-sm font-bold text-neutral-900 hover:text-[#ff7000] line-clamp-1"
                    >
                      {villa.name}
                    </Link>
                    <p className="text-[11px] text-neutral-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#ff7000]" />
                      {villa.location} • {villa.bedrooms} BHK
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-extrabold text-[#ff7000]">
                      ₹{villa.price.toLocaleString("en-IN")}
                      <span className="font-normal text-neutral-500"> / night</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => remove(villa.slug)}
                      aria-label="Remove from wishlist"
                      className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {savedVillas.length > 0 && (
          <div className="p-4 border-t border-neutral-100 bg-neutral-50 space-y-2">
            <a
              href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-sm"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Share Shortlist on WhatsApp
            </a>
            <button
              type="button"
              onClick={clear}
              className="w-full py-2 text-xs font-semibold text-neutral-500 hover:text-red-600 cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
