import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const cases = projects.filter((p) => p.caseStudy).map((p) => `/cases/${p.slug}`);
  return ["", "/sobre", "/design-grafico", ...cases].map((path) => ({ url: `${SITE_URL}${path}` }));
}
