import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Room from "@/models/Room";
import { getAdminStore } from "@/lib/adminStore";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const updates = await req.json();

    const conn = await connectDB();
    if (conn) {
      const updated = await Room.findOneAndUpdate({ slug }, updates, {
        new: true,
      }).lean();
      if (!updated) {
        return NextResponse.json({ error: "Villa not found." }, { status: 404 });
      }
      return NextResponse.json({ success: true, room: updated });
    }

    const store = getAdminStore();
    const idx = store.rooms.findIndex((r) => r.slug === slug);
    if (idx === -1) {
      return NextResponse.json({ error: "Villa not found." }, { status: 404 });
    }
    store.rooms[idx] = { ...store.rooms[idx], ...updates };
    return NextResponse.json({ success: true, room: store.rooms[idx] });
  } catch (error) {
    console.error("PATCH /api/rooms/[slug] error:", error);
    return NextResponse.json({ error: "Failed to update villa." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;

    const conn = await connectDB();
    if (conn) {
      await Room.deleteOne({ slug });
      return NextResponse.json({ success: true });
    }

    const store = getAdminStore();
    store.rooms = store.rooms.filter((r) => r.slug !== slug);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/rooms/[slug] error:", error);
    return NextResponse.json({ error: "Failed to delete villa." }, { status: 500 });
  }
}
