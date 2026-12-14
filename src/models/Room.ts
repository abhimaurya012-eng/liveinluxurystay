import mongoose, { Schema, model, models, Model } from "mongoose";

export interface ITourSection {
  title: string;
  subtitle?: string;
  images: string[];
}

export interface IRoom {
  slug: string;
  name: string;
  location: string;
  description: string;
  content: string;
  price: number;
  bedrooms: number;
  beds: number;
  size: number;
  maxAdults: number;
  maxChildren: number;
  isFeatured: boolean;
  amenities: string[];
  images: string[];
  pdfFile?: string;
  video?: string;
  tourSections?: ITourSection[];
}

const RoomSchema = new Schema<IRoom>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    content: { type: String, required: true },
    price: { type: Number, required: true },
    bedrooms: { type: Number, required: true },
    beds: { type: Number, required: true },
    size: { type: Number, required: true },
    maxAdults: { type: Number, required: true },
    maxChildren: { type: Number, default: 2 },
    isFeatured: { type: Boolean, default: false },
    amenities: [{ type: String }],
    images: [{ type: String }],
    pdfFile: { type: String },
    video: { type: String },
    tourSections: [
      {
        title: { type: String, required: true },
        subtitle: { type: String, default: "" },
        images: [{ type: String }],
      },
    ],
  },
  { timestamps: true }
);

const Room: Model<IRoom> = models.Room || model<IRoom>("Room", RoomSchema);
export default Room;
