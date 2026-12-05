import type { MetadataRoute } from "next";
import { httpsUrl } from "@/data/profile";
export default function sitemap(): MetadataRoute.Sitemap {
  const s = httpsUrl(process.env.SITE_URL);
  return s ? [{ url: s }] : [];
}
