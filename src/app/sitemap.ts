import type { MetadataRoute } from "next";
import { approvedSitemapUrls } from "@/lib/approved-routes.generated";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return approvedSitemapUrls.map((url) => ({
    url,
    changeFrequency: "weekly",
    priority: url === "https://codenclicksit.in/" ? 1 : 0.7,
  }));
}
