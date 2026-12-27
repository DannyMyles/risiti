import type { MetadataRoute } from "next"
import { site } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/how-it-works/", "/pricing/", "/join-the-pilot/", "/privacy-policy/", "/terms/"]
  return routes.map((route) => ({ url: `${site.url}${route}`, lastModified: new Date() }))
}
