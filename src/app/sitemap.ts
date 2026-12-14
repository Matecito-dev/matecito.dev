import type { MetadataRoute } from "next";
import { pages, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((path) => ({ url: SITE_URL + path }));
}
