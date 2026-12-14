import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CONTACT_INFO, PLACES } from "@/data/seedData";

export default function Footer() {
  return (
    <footer className="bg-[#fff5eb] text-neutral-800 border-t border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Link href="/" className="text-2xl font-extrabold text-[#ff7000]">
            Live In Luxury
          </Link>
          <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
            A premium villa stay brand offering handpicked aesthetic and luxury private pool villas
            across Lonavala, Karjat, Alibaug, and Pawna.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-base font-semibold text-neutral-900 mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-neutral-600">
            <li>
              <Link href="/" className="hover:text-[#ff7000] transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/rooms" className="hover:text-[#ff7000] transition">
                Our Villas
              </Link>
            </li>
            <li>
              <Link href="/galleries" className="hover:text-[#ff7000] transition">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="hover:text-[#ff7000] transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/list-your-property" className="hover:text-[#ff7000] transition">
                List Your Property
              </Link>
            </li>
            <li>
              <Link href="/contact-us" className="hover:text-[#ff7000] transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Locations */}
        <div>
          <h3 className="text-base font-semibold text-neutral-900 mb-4">Locations</h3>
          <ul className="space-y-2.5 text-sm text-neutral-600">
            {PLACES.map((place) => (
              <li key={place.slug}>
                <Link
                  href={`/rooms?location=${place.slug}`}
                  className="hover:text-[#ff7000] transition"
                >
                  Villas in {place.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-base font-semibold text-neutral-900 mb-4">Get In Touch</h3>
          <ul className="space-y-3 text-sm text-neutral-600">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#ff7000] shrink-0 mt-1" />
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#ff7000] shrink-0" />
              <a
                href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s+/g, "")}`}
                className="hover:text-[#ff7000]"
              >
                {CONTACT_INFO.phonePrimary}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#ff7000] shrink-0" />
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#ff7000]">
                {CONTACT_INFO.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#ff7000] shrink-0 mt-1" />
              <span>{CONTACT_INFO.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-[#222222] text-neutral-300 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 Live In Luxury. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/about-us" className="hover:text-[#ff7000] transition">
              About
            </Link>
            <Link href="/contact-us" className="hover:text-[#ff7000] transition">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
