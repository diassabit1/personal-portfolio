import type { MetadataRoute } from "next";
import { httpsUrl } from "@/data/profile";
export default function robots(): MetadataRoute.Robots {
  const s = httpsUrl(process.env.SITE_URL);
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(s ? { sitemap: new URL("/sitemap.xml", s).href } : {}),
  };
}
