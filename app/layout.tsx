import type { Metadata } from "next";
import { Krona_One, Familjen_Grotesk } from "next/font/google";
import "./globals.css";

const kronaOne = Krona_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-krona",
  display: "swap",
});

const familjenGrotesk = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "JRL Enterprises | GTA Handyman & Plumber — John Shows Up With the Right Parts",
  description:
    "JRL Enterprises — 24/7 handyman and plumbing services across Toronto and the GTA. John fixes leaks, unclogs drains, and handles home repairs in one visit. Call 647-716-0133 any time.",
  openGraph: {
    title: "JRL Enterprises — GTA Handyman & Plumber",
    description:
      "24/7 plumbing and handyman service across Toronto & GTA. John brings the parts and fixes it right. Call 647-716-0133.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${kronaOne.variable} ${familjenGrotesk.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
