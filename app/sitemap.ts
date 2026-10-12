import type { MetadataRoute } from "next";
import { locations, resources, services } from "@/lib/data";
import { staticPages } from "@/lib/static-pages";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["","/services","/service-areas","/resources",...staticPages.map((page) => `/${page.slug}`)];
  return [
    ...routes.map((path) => ({
      url:`${siteConfig.url}${path}`, lastModified:now,
      changeFrequency:(path === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority:path === "" ? 1 : .7
    })),
    ...services.map((item) => ({ url:`${siteConfig.url}/services/${item.slug}`, lastModified:now, changeFrequency:"monthly" as const, priority:.8 })),
    ...locations.map((item) => ({ url:`${siteConfig.url}/service-areas/${item.slug}`, lastModified:now, changeFrequency:"monthly" as const, priority:.75 })),
    ...resources.map((item) => ({ url:`${siteConfig.url}/resources/${item.slug}`, lastModified:now, changeFrequency:"monthly" as const, priority:.7 }))
  ];
}
