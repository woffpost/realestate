import type { MetadataRoute } from "next";
import { fetchProperties } from "@/services/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await fetchProperties();
  const base = "https://lumiere-estate.com";

  const propertyEntries = properties.map((p) => ({
    url: `${base}/objects/${p.id}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    { url: base, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${base}/catalog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    ...propertyEntries,
  ];
}
