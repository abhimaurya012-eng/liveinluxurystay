import { VILLAS, PLACES, type Villa } from "@/data/seedData";
import { connectDB } from "@/lib/mongodb";
import Room from "@/models/Room";

export interface BookingRecord {
  _id: string;
  villaSlug: string;
  villaName: string;
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  notes: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

export interface InquiryRecord {
  _id: string;
  type: "contact" | "partner";
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface AdminMemoryStore {
  seedCount: number;
  rooms: Villa[];
  bookings: BookingRecord[];
  inquiries: InquiryRecord[];
  amenities: string[];
  places: typeof PLACES;
}

declare global {
  // eslint-disable-next-line no-var
  var adminMemoryStore: AdminMemoryStore | undefined;
}

const initialBookings: BookingRecord[] = [
  {
    _id: "bk-1001",
    villaSlug: "5bhk-casa-coco-villa",
    villaName: "5BHK Casa Coco Villa",
    name: "Rohan Sharma",
    phone: "+91 98201 11223",
    email: "rohan@example.com",
    checkIn: "2026-12-18",
    checkOut: "2026-12-20",
    guests: 8,
    notes: "Family weekend getaway, poolside dinner setup.",
    status: "confirmed",
    createdAt: "2026-12-10T10:30:00.000Z",
  },
  {
    _id: "bk-1002",
    villaSlug: "5bhk-marshmallow-villa",
    villaName: "5BHK Marshmallow Villa",
    name: "Shruti Mehta",
    phone: "+91 98190 44556",
    email: "shruti@example.com",
    checkIn: "2026-12-24",
    checkOut: "2026-12-26",
    guests: 10,
    notes: "Pre-wedding shoot + stay.",
    status: "pending",
    createdAt: "2026-12-11T14:15:00.000Z",
  },
  {
    _id: "bk-1003",
    villaSlug: "saanjh-villa-6bhk",
    villaName: "Saanjh Villa 6BHK",
    name: "Vedant Patel",
    phone: "+91 97654 33221",
    email: "vedant@example.com",
    checkIn: "2026-12-30",
    checkOut: "2027-01-01",
    guests: 12,
    notes: "New Year celebration.",
    status: "confirmed",
    createdAt: "2026-12-12T09:00:00.000Z",
  },
];

const initialInquiries: InquiryRecord[] = [
  {
    _id: "inq-2001",
    type: "contact",
    name: "Ananya Desai",
    email: "ananya@example.com",
    phone: "+91 98211 77889",
    subject: "Brandshoot Inquiry",
    message: "Looking to book Marshmallow Villa for a 1-day fashion shoot.",
    createdAt: "2026-12-10T11:20:00.000Z",
  },
  {
    _id: "inq-2002",
    type: "partner",
    name: "Vikram Kulkarni",
    email: "vikram@example.com",
    phone: "+91 98330 55443",
    subject: "4BHK Pool Villa in Karjat",
    message: "We own a newly built 4BHK villa in Karjat and want to list with Live In Luxury.",
    createdAt: "2026-12-11T16:45:00.000Z",
  },
];

const initialAmenities = [
  "Private Swimming Pool",
  "High-Speed Wi-Fi",
  "Air Conditioning",
  "Caretaker & Housekeeping",
  "Music System",
  "Private Parking",
  "Outdoor Lawn",
  "Smart TV",
  "Bonfire Area",
  "Equipped Kitchen",
];

export function getAdminStore(): AdminMemoryStore {
  const totalSeedImages = VILLAS.reduce((sum, v) => sum + v.images.length, 0);
  if (!global.adminMemoryStore) {
    global.adminMemoryStore = {
      seedCount: totalSeedImages,
      rooms: [...VILLAS],
      bookings: [...initialBookings],
      inquiries: [...initialInquiries],
      amenities: [...initialAmenities],
      places: [...PLACES],
    };
  } else if (global.adminMemoryStore.seedCount !== totalSeedImages) {
    global.adminMemoryStore.rooms = [...VILLAS];
    global.adminMemoryStore.seedCount = totalSeedImages;
  }
  return global.adminMemoryStore;
}

export async function getVillaBySlug(slug: string): Promise<Villa | undefined> {
  try {
    const conn = await connectDB();
    if (conn) {
      const doc = await Room.findOne({ slug }).lean();
      if (doc) return doc as unknown as Villa;
    }
  } catch {
    // fallback to memory/seed
  }
  return getAdminStore().rooms.find((v) => v.slug === slug);
}
