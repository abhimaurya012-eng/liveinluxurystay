import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";
import { getAdminStore } from "@/lib/adminStore";

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const conn = await connectDB();
    if (conn) {
      await Inquiry.findByIdAndDelete(id);
      return NextResponse.json({ success: true });
    }

    const store = getAdminStore();
    store.inquiries = store.inquiries.filter((i) => i._id !== id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/inquiries/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete inquiry." }, { status: 500 });
  }
}
