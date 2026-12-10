import type { MetadataRoute } from "next";
import { SITE_PATHS, siteUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  return SITE_PATHS.map((path) => ({ url: path === "/" ? origin : `${origin}${path}` }));
}
