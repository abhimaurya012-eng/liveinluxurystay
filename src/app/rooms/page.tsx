import { Suspense } from "react";
import Link from "next/link";
import { BedDouble, Users, Maximize2, MapPin } from "lucide-react";
import { VILLAS, PLACES } from "@/data/seedData";

interface RoomsPageProps {
  searchParams: Promise<{
    location?: string;
    guests?: string;
  }>;
}

async function RoomsContent({ searchParams }: RoomsPageProps) {
  const params = await searchParams;
  const locationFilter = params.location?.toLowerCase() || "";
  const guestsFilter = Number(params.guests || 0);

  const filtered = VILLAS.filter((v) => {
    const matchLoc = !locationFilter || v.location.toLowerCase() === locationFilter;
    const matchGuests = !guestsFilter || v.maxAdults >= guestsFilter;
    return matchLoc && matchGuests;
  });

  return (
    <>
      {/* Filter Pills */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/rooms"
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
              !locationFilter
                ? "bg-[#ff7000] text-white"
                : "bg-white text-neutral-700 border border-[#d7cfc8] hover:border-[#ff7000]"
            }`}
          >
            All Locations
          </Link>
          {PLACES.map((p) => (
            <Link
              key={p.slug}
              href={`/rooms?location=${p.slug}`}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
                locationFilter === p.slug
                  ? "bg-[#ff7000] text-white"
                  : "bg-white text-neutral-700 border border-[#d7cfc8] hover:border-[#ff7000]"
              }`}
            >
              {p.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Villas Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-neutral-100">
            <p className="text-neutral-600">
              No villas matched your filter. Try clearing the location or guest filter.
            </p>
            <Link
              href="/rooms"
              className="mt-4 inline-block px-6 py-2.5 rounded-full bg-[#ff7000] text-white text-xs font-bold uppercase"
            >
              Show All Villas
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((villa) => (
              <div
                key={villa.slug}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition border border-neutral-100 flex flex-col"
              >
                <Link href={`/rooms/${villa.slug}`} className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={villa.images[0]}
                    alt={villa.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-neutral-900 text-xs font-semibold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#ff7000]" />
                    {villa.location}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col">
                  <Link
                    href={`/rooms/${villa.slug}`}
                    className="text-xl font-bold text-neutral-900 hover:text-[#ff7000] transition"
                  >
                    {villa.name}
                  </Link>
                  <p className="text-sm text-neutral-600 mt-2 line-clamp-2 flex-1">
                    {villa.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-600">
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="w-4 h-4 text-[#ff7000]" /> {villa.bedrooms} BHK
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#ff7000]" /> {villa.maxAdults} Guests
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize2 className="w-4 h-4 text-[#ff7000]" /> {villa.size} sq.ft
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-[#ff7000]">
                        ₹{villa.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs text-neutral-500"> / night</span>
                    </div>
                    <Link
                      href={`/rooms/${villa.slug}`}
                      className="px-5 py-2 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white text-xs font-bold uppercase tracking-wider transition"
                    >
                      View & Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function RoomsPage({ searchParams }: RoomsPageProps) {
  return (
    <div className="bg-[#f7f5f1]/50 min-h-screen">
      {/* Banner */}
      <section className="bg-[#222222] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ff7000]">
            Luxury Stays
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">Our Handpicked Villas</h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto">
            Private pool villas crafted for family vacations, weekend getaways, and celebrations.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-neutral-500">
            Loading villas...
          </div>
        }
      >
        <RoomsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
