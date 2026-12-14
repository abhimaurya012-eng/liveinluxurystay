import { GALLERIES, TESTIMONIALS } from "@/data/seedData";

export default function AdminContentPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Gallery &amp; Client Reviews</h1>
        <p className="text-xs text-slate-500">Overview of published gallery categories and testimonials</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-sm font-bold text-slate-900 mb-4">
          Galleries ({GALLERIES.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERIES.map((g) => (
            <div key={g.id} className="rounded-lg border border-slate-200 overflow-hidden">
              <img src={g.image} alt={g.title} className="w-full h-36 object-cover" />
              <div className="p-3">
                <p className="text-xs font-bold text-slate-900">{g.title}</p>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{g.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-sm font-bold text-slate-900 mb-4">
          Testimonials ({TESTIMONIALS.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-700">{t.quote}</p>
              <p className="text-xs font-bold text-slate-900 mt-2">
                {t.name} <span className="font-normal text-slate-500">— {t.role}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
