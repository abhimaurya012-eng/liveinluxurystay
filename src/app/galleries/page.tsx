import { GALLERIES, CLIENT_DIARIES } from "@/data/seedData";

export default function GalleriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#222222] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ff7000]">
            Gallery
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">Moments & Spaces</h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto">
            From brand shoots and pre-wedding frames to poolside family celebrations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {GALLERIES.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl overflow-hidden shadow-md border border-neutral-100 bg-white"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-5">
                <h2 className="text-lg font-bold text-neutral-900">{item.title}</h2>
                <p className="text-sm text-neutral-600 mt-1.5">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-8 text-center">
            Guest Memories
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {CLIENT_DIARIES.map((d) => (
              <div key={d.id} className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-bold">{d.name}</p>
                  <p className="text-xs text-[#ff7000]">{d.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
