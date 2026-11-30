import type { MetadataRoute } from "next";
import { site } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1, images: [`${site.url}/images/savio-circle.webp`] },
    { url: `${site.url}/v1/index.html`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
