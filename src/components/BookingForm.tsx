"use client";

import { useState } from "react";
import { Calendar, Users, CheckCircle2, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/data/seedData";

interface BookingFormProps {
  villaSlug: string;
  villaName: string;
  pricePerNight: number;
  maxAdults: number;
}

export default function BookingForm({
  villaSlug,
  villaName,
  pricePerNight,
  maxAdults,
}: BookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(4);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          villaSlug,
          villaName,
          name,
          phone,
          email,
          checkIn,
          checkOut,
          guests,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, msg: data.error || "Something went wrong." });
      } else {
        setStatus({ ok: true, msg: data.message });
        setName("");
        setPhone("");
        setEmail("");
        setNotes("");
      }
    } catch {
      setStatus({ ok: false, msg: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hi Live In Luxury! I would like to book ${villaName}${
      checkIn ? ` from ${checkIn}` : ""
    }${checkOut ? ` to ${checkOut}` : ""} for ${guests} guests.`
  );

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-[#d7cfc8]/60 p-6 sticky top-24">
      <div className="flex items-baseline justify-between pb-4 border-b border-neutral-100">
        <div>
          <span className="text-2xl font-bold text-[#ff7000]">
            ₹{pricePerNight.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-neutral-500"> / night</span>
        </div>
        <span className="text-xs font-medium text-neutral-500">Max {maxAdults} Guests</span>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-neutral-600 mb-1">Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full h-10 px-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">Phone *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full h-10 px-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-10 px-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="flex items-center gap-1 text-xs font-semibold text-neutral-600 mb-1">
              <Calendar className="w-3.5 h-3.5 text-[#ff7000]" /> Check-In *
            </label>
            <input
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full h-10 px-2.5 rounded-lg border border-[#d7cfc8] text-xs focus:outline-none focus:border-[#ff7000]"
            />
          </div>
          <div>
            <label className="flex items-center gap-1 text-xs font-semibold text-neutral-600 mb-1">
              <Calendar className="w-3.5 h-3.5 text-[#ff7000]" /> Check-Out *
            </label>
            <input
              type="date"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full h-10 px-2.5 rounded-lg border border-[#d7cfc8] text-xs focus:outline-none focus:border-[#ff7000]"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1 text-xs font-semibold text-neutral-600 mb-1">
            <Users className="w-3.5 h-3.5 text-[#ff7000]" /> Guests
          </label>
          <input
            type="number"
            min={1}
            max={maxAdults + 4}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full h-10 px-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-neutral-600 mb-1">
            Special Requests
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any celebration setup, meals, or questions..."
            className="w-full p-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-full bg-[#ff7000] hover:bg-[#e66500] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
        >
          {loading ? "Submitting..." : "Request Booking"}
        </button>

        <a
          href={`${CONTACT_INFO.whatsappUrl}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 rounded-full border border-green-600 text-green-700 hover:bg-green-50 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition"
        >
          <MessageCircle className="w-4 h-4" />
          Book via WhatsApp
        </a>

        {status && (
          <div
            className={`p-3 rounded-lg text-xs flex items-start gap-2 ${
              status.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
            }`}
          >
            {status.ok && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
            <span>{status.msg}</span>
          </div>
        )}
      </form>
    </div>
  );
}
