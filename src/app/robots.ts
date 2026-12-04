import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://uni-chatbot-one.vercel.app";
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/guide"],
      disallow: ["/admin", "/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}