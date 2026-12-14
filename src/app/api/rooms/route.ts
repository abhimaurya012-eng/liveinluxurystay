import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Room from "@/models/Room";
import { VILLAS } from "@/data/seedData";
import { getAdminStore } from "@/lib/adminStore";

export async function GET() {
  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ source: "memory", rooms: getAdminStore().rooms });
    }

    let rooms = await Room.find().lean();
    if (rooms.length === 0) {
      await Room.insertMany(VILLAS);
      rooms = await Room.find().lean();
    }

    return NextResponse.json({ source: "mongodb", rooms });
  } catch (error) {
    console.error("GET /api/rooms error:", error);
    return NextResponse.json({ source: "memory-fallback", rooms: getAdminStore().rooms });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      location,
      description,
      content,
      price,
      bedrooms,
      size,
      maxAdults,
      isFeatured,
      amenities,
      images,
      pdfFile,
      video,
      tourSections,
    } = body;

    if (!name || !location || !price) {
      return NextResponse.json(
        { error: "Name, location, and price are required." },
        { status: 400 }
      );
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const newRoom = {
      slug,
      name,
      location,
      description: description || `Luxury villa in ${location}`,
      content: content || description || `Experience ${name} in ${location}.`,
      price: Number(price),
      bedrooms: Number(bedrooms) || 4,
      beds: Number(bedrooms) || 4,
      size: Number(size) || 3500,
      maxAdults: Number(maxAdults) || 10,
      maxChildren: 3,
      isFeatured: Boolean(isFeatured),
      amenities: Array.isArray(amenities)
        ? amenities
        : ["Private Swimming Pool", "Wi-Fi", "Air Conditioning"],
      images:
        Array.isArray(images) && images.length > 0
          ? images
          : ["/storage/general/dsc00188.jpg"],
      ...(pdfFile ? { pdfFile } : {}),
      ...(video ? { video } : {}),
      tourSections: Array.isArray(tourSections) ? tourSections : [],
    };

    const conn = await connectDB();
    if (conn) {
      const created = await Room.create(newRoom);
      return NextResponse.json({ success: true, room: created });
    }

    const store = getAdminStore();
    store.rooms.unshift(newRoom);
    return NextResponse.json({ success: true, room: newRoom });
  } catch (error) {
    console.error("POST /api/rooms error:", error);
    return NextResponse.json({ error: "Failed to create villa." }, { status: 500 });
  }
}
