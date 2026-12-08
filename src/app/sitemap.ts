import type { MetadataRoute } from "next";
import { servicesData } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.visioninfotech.com";
  const staticRoutes = ["", "/about", "/services", "/portfolio", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.85,
    })
  );

  const serviceRoutes = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
