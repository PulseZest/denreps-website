import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/support/",
    "/privacy/",
    "/terms/",
    "/community-guidelines/",
    "/child-safety/",
    "/delete-account/",
  ].map((path) => ({ url: site.url + path }));
}
