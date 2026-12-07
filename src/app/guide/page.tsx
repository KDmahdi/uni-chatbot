import type { Metadata } from "next";
import GuideClient from "./GuideClient";
import { FAQ_ITEMS } from "@/data/guideData";
import { SITE_URL } from "@/app/layout";

export const metadata: Metadata = {
  title: "راهنما و سوالات متداول",
  description:
    "راهنمای جامع چت بات و دستیار هوشمند دانشگاه رازی؛ آموزش پیش‌انتخاب واحد بدون تداخل با گزارش ۲۷۲ گلستان، برنامه هفتگی کلاس‌ها، امتحانات و مرجع کد گزارش‌های گلستان.",
  alternates: {
    canonical: "/guide",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: `${SITE_URL}/guide`,
    siteName: "چت بات و دستیار هوشمند دانشگاه رازی",
    title: "راهنما و سوالات متداول | چت بات و دستیار هوشمند دانشگاه رازی",
    description:
      "آموزش کامل پیش‌انتخاب واحد بدون تداخل، استعلام برنامه کلاسی و امتحانات و مرجع کد گزارش‌ها و پردازش‌های گلستان دانشگاه رازی.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "راهنمای چت بات و دستیار هوشمند دانشگاه رازی",
      },
    ],
  },
};

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "صفحه اصلی",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "راهنما و سوالات متداول",
          item: `${SITE_URL}/guide`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function GuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(guideJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <GuideClient />
    </>
  );
}