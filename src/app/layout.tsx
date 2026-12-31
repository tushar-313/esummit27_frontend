import type { Metadata } from "next";
import { Anton, Anybody, Archivo_Black, Cuprum, Orbitron, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { MotionSystem } from "@/components/layout/MotionSystem";
import { RouteShutter } from "@/components/layout/RouteShutter";
import { site } from "@/config/site";
import "./globals.css";

const orbitron = Orbitron({
  weight: ["700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-display-wide",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-clean-sans",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-welcome",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cta",
  display: "swap",
});

const anybody = Anybody({
  weight: ["600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-anybody",
  display: "swap",
});

const cuprum = Cuprum({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-cuprum",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: site.name,
  description: site.description,
  icons: { icon: "/favicon.ico" },
  applicationName: site.name,
  category: "Education",
  keywords: ["E-Summit 2027", "E-Summit IIIT Nagpur", "entrepreneurship summit", "startup events", "student entrepreneurship", "workshops", "IIIT Nagpur"],
  referrer: "origin-when-cross-origin",
  openGraph: { siteName: site.name, type: "website", images: [{ url: site.shareImage, width: 1090, height: 838, alt: site.name }] },
  twitter: { card: "summary_large_image", images: [site.shareImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${anton.variable} ${anybody.variable} ${cuprum.variable} ${playfairDisplay.variable} ${orbitron.variable} ${plusJakarta.variable}`}
    >
      <body>
        <RouteShutter />
        <MotionSystem>{children}</MotionSystem>
      </body>
    </html>
  );
}
