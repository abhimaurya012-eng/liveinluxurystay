import mongoose, { Schema, model, models, Model } from "mongoose";

export interface IInquiry {
  type: "contact" | "partner";
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

const InquirySchema = new Schema<IInquiry>(
  {
    type: { type: String, enum: ["contact", "partner"], default: "contact" },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    subject: { type: String, default: "" },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

const Inquiry: Model<IInquiry> =
  models.Inquiry || model<IInquiry>("Inquiry", InquirySchema);
export default Inquiry;
