"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileDown,
  Share2,
  Play,
  Images,
  X,
  ChevronDown,
  Phone,
  ArrowLeft,
  LogIn,
  LogOut,
  Check,
  UtensilsCrossed,
  Leaf,
  ChefHat,
  CalendarX2,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/seedData";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export function VillaBackButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) {
          router.back();
        } else {
          router.push("/rooms");
        }
      }}
      aria-label="Go Back"
      title="Back"
      className="absolute top-3 left-3 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-neutral-900 text-neutral-800 hover:text-white shadow-md backdrop-blur-xs flex items-center justify-center transition cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" />
    </button>
  );
}

export function VillaFloatingIcons({ villaName }: { villaName: string }) {
  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.share) {
      await navigator
        .share({ title: villaName, url: window.location.href })
        .catch(() => {});
    } else {
      await navigator.clipboard.writeText(window.location.href).catch(() => {});
      alert("Villa link copied!");
    }
  };

  const whatsappHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hi Live In Luxury! I am interested in ${villaName}.`
  )}`;

  return (
    <div className="absolute top-3 right-3 z-20 flex flex-col gap-2">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="Chat on WhatsApp"
        className="w-9 h-9 rounded-full bg-white/95 hover:bg-[#25D366] text-[#25D366] hover:text-white shadow-md backdrop-blur-xs flex items-center justify-center transition"
      >
        <WhatsAppIcon className="w-4 h-4" />
      </a>
      <a
        href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s+/g, "")}`}
        aria-label="Call Us"
        title="Call Us"
        className="w-9 h-9 rounded-full bg-white/95 hover:bg-[#ff7000] text-[#ff7000] hover:text-white shadow-md backdrop-blur-xs flex items-center justify-center transition"
      >
        <Phone className="w-4 h-4" />
      </a>
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share"
        title="Share Villa"
        className="w-9 h-9 rounded-full bg-white/95 hover:bg-neutral-900 text-neutral-800 hover:text-white shadow-md backdrop-blur-xs flex items-center justify-center transition cursor-pointer"
      >
        <Share2 className="w-4 h-4" />
      </button>
    </div>
  );
}

interface VillaActionBarProps {
  slug: string;
  name: string;
  pdfFile?: string;
  video?: string;
  photoCount: number;
}

export function VillaActionBar({
  slug,
  name,
  pdfFile,
  video,
  photoCount,
}: VillaActionBarProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator
        .share({ title: name, url: window.location.href })
        .catch(() => {});
    } else {
      await navigator.clipboard.writeText(window.location.href).catch(() => {});
      alert("Villa link copied!");
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
        {pdfFile && (
          <a
            href={pdfFile}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg bg-[#ff7000] hover:bg-[#e66500] text-white text-xs font-bold shadow-md shadow-[#ff7000]/25 transition whitespace-nowrap"
          >
            <FileDown className="w-4 h-4 shrink-0" />
            Download Brochure
          </a>
        )}
        {video && (
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg bg-[#ff7000] hover:bg-[#e66500] text-white text-xs font-bold shadow-md shadow-[#ff7000]/25 transition cursor-pointer whitespace-nowrap"
          >
            <Play className="w-4 h-4 shrink-0" />
            Watch Video
          </button>
        )}
        <button
          type="button"
          onClick={handleShare}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg border border-neutral-300 text-neutral-700 hover:border-[#ff7000] hover:text-[#ff7000] text-xs font-semibold transition cursor-pointer whitespace-nowrap"
        >
          <Share2 className="w-4 h-4 shrink-0" />
          Share
        </button>
        <Link
          href={`/rooms/${slug}/tour`}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg bg-[#222222] hover:bg-[#ff7000] text-white text-xs font-semibold transition whitespace-nowrap"
        >
          <Images className="w-4 h-4 shrink-0" />
          Villa Tour ({photoCount})
        </Link>
      </div>

      {videoOpen && video && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <button
            type="button"
            onClick={() => setVideoOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <video
            src={video}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl bg-black"
          />
        </div>
      )}
    </>
  );
}

const VILLA_FAQS = [
  {
    q: "What are the standard Check-In and Check-Out timings?",
    a: "Standard Check-In time is 1:00 PM and Check-Out time is 11:00 AM. Early check-in or late check-out is subject to availability.",
  },
  {
    q: "Are outside food or in-house meals available?",
    a: "Yes! Our dedicated caretaker and in-house chef team can prepare freshly cooked breakfast, lunch, high-tea, and dinner on request, or you can order in.",
  },
  {
    q: "Is a refundable security deposit required at check-in?",
    a: "Yes, a standard refundable security deposit is collected at check-in and refunded in full at check-out after a quick property inspection.",
  },
  {
    q: "Are music and poolside celebrations allowed?",
    a: "Outdoor music is permitted up to 10:00 PM as per local guidelines, after which guests can continue enjoying indoor music at comfortable volume.",
  },
];

export function VillaAboutText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > 220;

  return (
    <div>
      <p
        className={`text-sm sm:text-base text-neutral-600 leading-relaxed ${
          expanded ? "" : "line-clamp-6 md:line-clamp-4"
        }`}
      >
        {text}
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 text-xs sm:text-sm font-bold text-[#ff7000] hover:text-[#e66500] underline underline-offset-4 cursor-pointer"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
    </div>
  );
}

export function VillaPolicyTabs() {
  const [activeTab, setActiveTab] = useState<"checkin" | "rules" | "cancellation" | "meals">("checkin");

  const tabs = [
    { id: "checkin" as const, label: "Check-In" },
    { id: "rules" as const, label: "Villa Rules" },
    { id: "cancellation" as const, label: "Cancellation" },
    { id: "meals" as const, label: "Meals" },
  ];

  const rules = [
    "1. Check-in: 2:00 PM – Check-out: 11:00 AM.",
    "2. Caretaker Timings: 9:00 AM – 9:00 PM.",
    "3. Security deposit of ₹10,000 will be charged for every booking.",
    "4. Smoking is strictly prohibited inside the rooms.",
    "5. Smoking is allowed outdoors & terrace area. Violating this policy may result in fines.",
    "6. The kitchen, if accessible, is for light cooking only (e.g., tea, coffee, Maggi, noodles).",
    "7. Outdoor music is permitted until 10:00 PM as per local guidelines.",
  ];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs">
      {/* Pill Tabs */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pb-5 border-b border-neutral-100">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`w-full sm:w-auto px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold border text-center transition cursor-pointer ${
                isActive
                  ? "bg-[#ff7000] border-[#ff7000] text-white shadow-sm"
                  : "bg-white border-[#ff7000] text-neutral-800 hover:bg-orange-50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="pt-5">
        {activeTab === "checkin" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-neutral-900 flex items-center gap-2 mb-3">
                <LogIn className="w-5 h-5 text-[#ff7000]" />
                Check-In
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                <li className="flex items-start gap-2">
                  <span className="text-neutral-900 font-bold">•</span>
                  <span>
                    Check-in: From <strong className="text-neutral-900">02:00 PM</strong> onwards
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neutral-900 font-bold">•</span>
                  <span>Please carry a valid government ID for verification</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neutral-900 font-bold">•</span>
                  <span>Early check-in may be possible upon request, subject to availability</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-neutral-900 flex items-center gap-2 mb-3">
                <LogOut className="w-5 h-5 text-[#ff7000]" />
                Check-Out
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                <li className="flex items-start gap-2">
                  <span className="text-neutral-900 font-bold">•</span>
                  <span>
                    Check-out: By <strong className="text-neutral-900">11:00 AM</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neutral-900 font-bold">•</span>
                  <span>Late check-out requests can be accommodated based on availability</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === "rules" && (
          <div>
            <h3 className="text-lg font-bold text-[#ff7000] mb-4">Villa Rules</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-600">
              {rules.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#ff7000] shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "cancellation" && (
          <div>
            <h3 className="text-lg font-bold text-[#ff7000] flex items-center gap-2 mb-4">
              <CalendarX2 className="w-5 h-5" />
              Cancellation Policy
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#ff7000] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neutral-900">15+ days before check-in:</strong> 100% refund or free date reschedule (subject to availability).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#ff7000] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neutral-900">7 to 14 days before check-in:</strong> 50% refund of the booking amount.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#ff7000] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neutral-900">Less than 7 days before check-in:</strong> Non-refundable.
                </span>
              </li>
            </ul>
          </div>
        )}

        {activeTab === "meals" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                <Leaf className="w-3.5 h-3.5" />
                100% Pure Veg Options
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                <UtensilsCrossed className="w-3.5 h-3.5" />
                Gourmet Non-Veg
              </span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#ff7000]">Culinary Experience</h3>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                Enjoy a variety of dining choices during your stay. Whether you prefer a private chef or a home-cooked meal, we provide total flexibility.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#faf7f2] border border-[#d7cfc8]/40 flex items-start gap-3">
              <ChefHat className="w-6 h-6 text-[#ff7000] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-neutral-900">Chef-on-Call Service</h4>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                  Our professional chefs are available to prepare fresh, customized meals from our curated breakfast, lunch, evening snacks, BBQ, and dinner menus.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function VillaFaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {VILLA_FAQS.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div
            key={idx}
            className="rounded-xl border border-neutral-200 bg-white overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : idx)}
              className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-sm font-semibold text-neutral-900 cursor-pointer"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#ff7000] shrink-0 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-4 pb-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
