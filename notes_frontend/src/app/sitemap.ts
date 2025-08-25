import type { MetadataRoute } from "next";

// PUBLIC_INTERFACE
export default function sitemap(): MetadataRoute.Sitemap {
  /** Generates a minimal static sitemap for static export. */
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/auth/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];
}
