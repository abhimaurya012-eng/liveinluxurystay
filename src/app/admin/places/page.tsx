import { PLACES, VILLAS } from "@/data/seedData";
import { MapPin } from "lucide-react";

export default function AdminPlacesPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Locations / Places</h1>
        <p className="text-xs text-slate-500">Destinations configured across the website</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PLACES.map((p) => {
          const count = VILLAS.filter(
            (v) => v.location.toLowerCase() === p.slug.toLowerCase()
          ).length;
          return (
            <div
              key={p.slug}
              className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col items-center text-center"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-16 h-16 object-contain mb-3"
              />
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#ff7000]" />
                {p.name}
              </h2>
              <p className="text-xs text-slate-500 mt-1">{p.subtitle}</p>
              <span className="mt-3 px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                {count} Villas
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
