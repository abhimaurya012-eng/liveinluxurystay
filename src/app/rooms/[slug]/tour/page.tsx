import { Suspense } from "react";
import { notFound } from "next/navigation";
import { VILLAS, getVillaTourSections } from "@/data/seedData";
import { getVillaBySlug } from "@/lib/adminStore";
import VillaTourClient from "@/components/VillaTourClient";

interface TourPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return VILLAS.map((v) => ({ slug: v.slug }));
}

async function TourContent({ params }: TourPageProps) {
  const { slug } = await params;
  const villa = await getVillaBySlug(slug);

  if (!villa) {
    notFound();
  }

  const sections = getVillaTourSections(villa);
  return <VillaTourClient villa={villa} sections={sections} />;
}

export default function VillaTourPage({ params }: TourPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-sm text-neutral-500">
          Loading Villa Tour...
        </div>
      }
    >
      <TourContent params={params} />
    </Suspense>
  );
}
