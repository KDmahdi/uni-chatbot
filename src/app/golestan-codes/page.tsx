import type { Metadata } from "next";
import rawGolestanData from "@/data/golestan_reports_processes.json";
import GolestanCodesClient, { type GolestanItem } from "./GolestanCodesClient";
import { SITE_URL } from "@/app/layout";

export const metadata: Metadata = {
  title: "لیست کامل کد گزارش‌ها و پردازش‌های سیستم گلستان",
  description:
    "مرجع کامل و قابل جستجوی ۴۶ کد گزارش و پردازش سامانه جامع گلستان دانشجویان (گزارش ۲۷۲ تطبیق واحد، گزارش ۴۲۸ کارت امتحان، گزارش ۷۸ برنامه هفتگی، اعتراض به نمره و اشتغال به تحصیل) همراه با پاسخگویی هوشمند.",
  alternates: {
    canonical: "/golestan-codes",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: `${SITE_URL}/golestan-codes`,
    siteName: "چت بات و دستیار هوشمند دانشگاه رازی",
    title:
      "لیست کامل کد گزارش‌ها و پردازش‌های سیستم گلستان | چت بات دانشگاه رازی",
    description:
      "جستجوی سریع شماره گزارش‌ها و پردازش‌های آموزشی، مالی و خوابگاه در سیستم گلستان دانشجویان.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "مرجع کد گزارش‌ها و پردازش‌های سیستم گلستان",
      },
    ],
  },
};

export default function GolestanCodesPage() {
  const items = rawGolestanData.items as GolestanItem[];

  const jsonLd = {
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
            name: "کد گزارش‌ها و پردازش‌های گلستان",
            item: `${SITE_URL}/golestan-codes`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "فهرست گزارش‌ها و پردازش‌های سیستم جامع دانشگاهی گلستان",
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${item.kind} ${item.code} - ${item.title}`,
          description: item.description,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <GolestanCodesClient
        items={items}
        totalReports={rawGolestanData.total_reports}
        totalProcesses={rawGolestanData.total_processes}
      />
    </>
  );
}