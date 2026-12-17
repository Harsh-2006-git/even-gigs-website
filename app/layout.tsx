import type { Metadata } from "next";
import {
  DM_Serif_Display,
  Inter,
  Nunito,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif-display",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-nunito",
});

const tiroDevanagariHindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-tiro-devanagari-hindi",
});

export const metadata: Metadata = {
  title: "EvenGigs",
  description:
    "Even Gigs helps women across India find work close to home. Verified employers. Clear pay. Jobs you can reach.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${dmSerifDisplay.variable} ${nunito.variable} ${tiroDevanagariHindi.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
