import { notFound } from "next/navigation";
import { getVillaBySlug } from "@/lib/adminStore";
import AdminVillaForm from "@/components/admin/AdminVillaForm";

export default async function AdminEditRoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const villa = await getVillaBySlug(slug);

  if (!villa) {
    notFound();
  }

  return <AdminVillaForm initialVilla={villa} />;
}
