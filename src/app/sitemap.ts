import type { MetadataRoute } from "next";
import { SITE_URL } from "./layout";
import { getAllDepartments } from "@/lib/coursesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const departmentEntries: MetadataRoute.Sitemap = getAllDepartments().map(
    (dept) => ({
      url: `${SITE_URL}/courses/${dept.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/guide`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/golestan-codes`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/courses`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...departmentEntries,
  ];
}