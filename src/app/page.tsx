import Link from "next/link";
import { CheckCircle2, Quote, ArrowRight } from "lucide-react";
import CheckAvailabilityBar from "@/components/CheckAvailabilityBar";
import LovedHomesCarousel from "@/components/LovedHomesCarousel";
import VillaLocationSlider from "@/components/VillaLocationSlider";
import VideoCarousel from "@/components/VideoCarousel";
import AutoHorizontalSlider from "@/components/AutoHorizontalSlider";
import {
  PLACES,
  VILLAS,
  TESTIMONIALS,
  CLIENT_DIARIES,
  GALLERIES,
} from "@/data/seedData";

export default function HomePage() {
  const locationsWithVillas = PLACES.map((place) => ({
    place,
    villas: VILLAS.filter(
      (v) => v.location.toLowerCase() === place.slug.toLowerCase()
    ),
  })).filter((group) => group.villas.length > 0);

  return (
    <div>
      {/* 1. Full Luxury Villa Hero Section + Search Bar */}
      <section className="relative w-full min-h-[430px] sm:min-h-[520px] lg:min-h-[580px] py-10 sm:py-14 flex flex-col justify-between items-center overflow-hidden bg-neutral-900">
        <img
          src="/storage/img-4046.png"
          alt="Live In Luxury Private Pool Villas"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70 pointer-events-none" />

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center text-white px-4 max-w-3xl mx-auto py-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#ff7000] text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] shadow-md mb-4">
            Private Pool Villas • Lonavala
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-md">
            Experience Luxury Villa Stays
          </h1>
          <p className="mt-3 text-xs sm:text-base text-neutral-100 max-w-xl drop-shadow-xs">
            Handpicked aesthetic villas with private pools, curated dining &amp; unforgettable celebration vibes.
          </p>
        </div>

        <CheckAvailabilityBar />
      </section>

      {/* 2. Most Loved Homes in Maharashtra (Airbnb-style Slider) */}
      <LovedHomesCarousel />

      {/* 4. Discover Our Villas — Per-Location Single-Row Sliders */}
      <section className="py-7 sm:py-10 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5 sm:mb-7">
            <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#ff7000]">
              Handpicked Stays
            </span>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 mt-1 sm:mt-1.5">
              Discover Our Villas
            </h2>
          </div>

          {locationsWithVillas.map(({ place, villas }) => (
            <VillaLocationSlider
              key={place.slug}
              locationName={
                place.name.charAt(0) + place.name.slice(1).toLowerCase()
              }
              locationSlug={place.slug}
              villas={villas}
            />
          ))}

          <div className="mt-6 flex justify-center">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-xs sm:text-sm font-bold text-white transition shadow-sm"
            >
              View All ({VILLAS.length}) Villas <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Video Carousel */}
      <VideoCarousel />

      {/* 6. Testimonials (Horizontal Auto-Slider) */}
      <AutoHorizontalSlider
        eyebrow="Testimonials"
        title="What Our Clients Say"
        bgClass="bg-white"
      >
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className="shrink-0 w-[82%] sm:w-[48%] lg:w-[31.5%] snap-start bg-[#f7f5f1] rounded-2xl p-6 border border-[#d7cfc8]/40 flex flex-col justify-between"
          >
            <div>
              <Quote className="w-7 h-7 text-[#ff7000]/40 mb-3" />
              <p className="text-sm text-neutral-700 leading-relaxed">{t.quote}</p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <img
                src={t.image}
                alt={t.name}
                className="w-11 h-11 rounded-full object-cover border border-[#ff7000]/30"
              />
              <div>
                <h4 className="text-sm font-bold text-neutral-900">{t.name}</h4>
                <p className="text-xs text-neutral-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </AutoHorizontalSlider>

      {/* 7. Client Diaries (Horizontal Auto-Slider) */}
      <AutoHorizontalSlider
        eyebrow="Memories"
        title="Client Diaries"
        dark
        bgClass="bg-neutral-900"
      >
        {CLIENT_DIARIES.map((item) => (
          <div
            key={item.id}
            className="shrink-0 w-[64%] sm:w-[40%] lg:w-[27%] snap-start relative rounded-2xl overflow-hidden aspect-[4/5] group"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-sm font-bold">{item.name}</p>
              <p className="text-xs text-[#ff7000]">{item.tag}</p>
            </div>
          </div>
        ))}
      </AutoHorizontalSlider>

      {/* 8. Galleries (Horizontal Auto-Slider) */}
      <AutoHorizontalSlider
        eyebrow="Curated Experiences"
        title="Our Gallery"
        bgClass="bg-white"
        bottomSlot={
          <Link
            href="/galleries"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-xs sm:text-sm font-bold text-white transition shadow-sm"
          >
            Explore All Gallery <ArrowRight className="w-4 h-4" />
          </Link>
        }
      >
        {GALLERIES.map((g) => (
          <Link
            key={g.id}
            href="/galleries"
            className="shrink-0 w-[80%] sm:w-[46%] lg:w-[31.5%] snap-start group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md"
          >
            <img
              src={g.image}
              alt={g.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <h3 className="text-lg font-bold">{g.title}</h3>
              <p className="text-xs text-neutral-200 mt-1 line-clamp-2">{g.description}</p>
            </div>
          </Link>
        ))}
      </AutoHorizontalSlider>

      {/* 9. About Us */}
      <section className="py-10 sm:py-14 bg-[#fff5eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/storage/general/dsc09587.jpg"
              alt="Live In Luxury Villa"
              className="rounded-2xl object-cover w-full h-72 sm:h-80 shadow-md"
            />
            <img
              src="/storage/general/dsc00460.jpg"
              alt="Luxury Poolside"
              className="rounded-2xl object-cover w-full h-72 sm:h-80 shadow-md mt-8"
            />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff7000]">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
              About Live In Luxury
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
              Live In Luxury is a premium villa stay brand offering handpicked aesthetic and luxury
              villas in prime locations. We believe that a perfect vacation is a blend of comfort,
              style, and unforgettable experiences—and that’s exactly what we offer.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Beautiful, Aesthetic & Well-Designed Interiors",
                "Excellent Hospitality & Dedicated Caretakers",
                "Great Pool & Outdoor Celebration Vibes",
              ].map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm font-medium text-neutral-800">
                  <CheckCircle2 className="w-5 h-5 text-[#ff7000] shrink-0" />
                  {point}
                </li>
              ))}
            </ul>

            <Link
              href="/about-us"
              className="mt-8 inline-block px-7 py-3.5 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white text-xs font-bold uppercase tracking-wider transition"
            >
              Discover More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
