import mongoose, { Schema, model, models, Model } from "mongoose";

export interface IBooking {
  villaSlug: string;
  villaName: string;
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  notes?: string;
  status?: "pending" | "confirmed" | "cancelled";
}

const BookingSchema = new Schema<IBooking>(
  {
    villaSlug: { type: String, required: true },
    villaName: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    checkIn: { type: String, required: true },
    checkOut: { type: String, required: true },
    guests: { type: Number, required: true, min: 1 },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Booking: Model<IBooking> =
  models.Booking || model<IBooking>("Booking", BookingSchema);
export default Booking;
