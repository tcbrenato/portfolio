import type { NextConfig } from "next";

// En-têtes de sécurité appliqués à toutes les pages.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Les liens privés ne doivent jamais fuiter vers d'autres sites via le Referer.
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(self), microphone=(self), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

// Pages privées : jamais indexées par les moteurs de recherche.
const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    // Racine explicite : évite de remonter vers un autre projet parent.
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/p/:path*", headers: noindex },
      { source: "/suivi/:path*", headers: noindex },
      { source: "/creer/:path*", headers: noindex },
      { source: "/creer", headers: noindex },
      { source: "/api/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
