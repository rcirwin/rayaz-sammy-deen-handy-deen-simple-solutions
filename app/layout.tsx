import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Handy Deen Simple Solutions | Mississauga Handyman — Available 24/7, Same-Day Service",
  description:
    "Handy Deen Simple Solutions in Mississauga: reliable handyman available 24/7 for same-day repairs, plumbing, electrical, drywall, painting, and more. Call 647-461-7779.",
  openGraph: {
    title: "Handy Deen Simple Solutions | Mississauga Handyman — Available 24/7, Same-Day Service",
    description:
      "Need a handyman now? Rayaz Deen answers the call 24/7. Same-day service across Mississauga. No waiting, no guessing — just straight-talking repairs done right. Call 647-461-7779.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
