import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "چت بات و دستیار هوشمند دانشگاه رازی",
    short_name: "دستیار رازی",
    description:
      "چت بات هوش مصنوعی دانشجویان دانشگاه رازی کرمانشاه برای پیش‌انتخاب واحد بدون تداخل، برنامه کلاس‌ها و راهنمای گلستان",
    start_url: "/",
    display: "standalone",
    dir: "rtl",
    lang: "fa",
    background_color: "#f8fafc",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}