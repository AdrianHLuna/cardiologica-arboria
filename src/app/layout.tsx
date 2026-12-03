import type { Metadata, Viewport } from "next";
import { Sora, IBM_Plex_Sans } from "next/font/google";
import { clinic } from "@/data";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import Header from "@/components/Header";
import HeaderHeightVar from "@/components/HeaderHeightVar";
import Footer from "@/components/Footer";
import StickyBottomNav from "@/components/StickyBottomNav";
import FloatingButtons from "@/components/FloatingButtons";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${clinic.name} — Cardiología en ${clinic.city}`,
    template: `%s | ${clinic.name}`,
  },
  description: `${clinic.name}, consultorio de cardiología con 3 médicos cardiólogos en ${clinic.city}, ${clinic.state}: ecocardiografía, cardiología intervencionista y hemodinamia.`,
  openGraph: {
    title: `${clinic.name} — Cardiología en ${clinic.city}`,
    description: clinic.legalDescription,
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#151651",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${sora.variable} ${plexSans.variable}`}>
      <body className="pb-16 md:pb-0">
        <GoogleAnalytics />
        <HeaderHeightVar />
        <Header />
        {children}
        <Footer />
        <FloatingButtons />
        <StickyBottomNav />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
