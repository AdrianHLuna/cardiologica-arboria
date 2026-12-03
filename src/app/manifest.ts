import type { MetadataRoute } from "next";
import { clinic } from "@/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${clinic.name} — Cardiología en ${clinic.city}`,
    short_name: clinic.name,
    description: clinic.legalDescription.substring(0, 160),
    start_url: "/",
    display: "standalone",
    background_color: "#fcfcfe",
    theme_color: "#fe0202",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
