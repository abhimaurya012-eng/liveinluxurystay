import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { getAdminStore } from "@/lib/adminStore";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const { status } = await req.json();

    if (!["pending", "confirmed", "cancelled"].includes(status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const conn = await connectDB();
    if (conn) {
      const updated = await Booking.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      ).lean();
      if (!updated) {
        return NextResponse.json({ error: "Booking not found." }, { status: 404 });
      }
      return NextResponse.json({ success: true, booking: updated });
    }

    const store = getAdminStore();
    const item = store.bookings.find((b) => b._id === id);
    if (!item) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }
    item.status = status;
    return NextResponse.json({ success: true, booking: item });
  } catch (error) {
    console.error("PATCH /api/bookings/[id] error:", error);
    return NextResponse.json({ error: "Failed to update booking." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const conn = await connectDB();
    if (conn) {
      await Booking.findByIdAndDelete(id);
      return NextResponse.json({ success: true });
    }

    const store = getAdminStore();
    store.bookings = store.bookings.filter((b) => b._id !== id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/bookings/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete booking." }, { status: 500 });
  }
}
