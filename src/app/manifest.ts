import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Burgizza – Burgers & Pizza, Multan",
    short_name: "Burgizza",
    description: "Order loaded pizza and zinger burgers from Burgizza, open till 4 AM.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0c0a09",
    theme_color: "#f97316",
    icons: [
      { src: "/bur.jpeg", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/bur.jpeg", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/bur.jpeg", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}