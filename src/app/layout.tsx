import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import PublicShell from "@/components/PublicShell";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Live In Luxury | Handpicked Luxury Villas in Lonavala, Karjat, Alibaug & Pawna",
  description:
    "Live In Luxury offers handpicked aesthetic and luxury villas with private pools in Lonavala, Karjat, Alibaug, and Pawna.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#222222]">
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
