import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://uni-chatbot-one.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "دستیار هوشمند دانشگاه رازی | انتخاب واحد، برنامه کلاس‌ها و گلستان",
    template: "%s | دستیار هوشمند دانشگاه رازی",
  },
  description:
    "سامانه هوش مصنوعی دانشجویان دانشگاه رازی کرمانشاه؛ مشاوره انتخاب واحد بدون تداخل با تحلیل گزارش ۲۷۲ گلستان، استعلام برنامه هفتگی کلاس‌ها و امتحانات، اساتید و کد گزارش‌های گلستان.",
  keywords: [
    "دستیار هوشمند دانشگاه رازی",
    "چت بات دانشگاه رازی",
    "انتخاب واحد دانشگاه رازی",
    "گزارش ۲۷۲ گلستان",
    "برنامه هفتگی کلاس های دانشگاه رازی",
    "دانشگاه رازی کرمانشاه",
    "دانشکده علوم دانشگاه رازی",
    "کد گزارش های گلستان",
  ],
  authors: [{ name: "مهدی هاشمی" }],
  creator: "مهدی هاشمی",
  publisher: "دانشگاه رازی کرمانشاه",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    siteName: "دستیار هوشمند دانشگاه رازی",
    title: "دستیار هوشمند دانشگاه رازی | مشاوره انتخاب واحد و برنامه کلاسی",
    description:
      "چیدمان هوشمند واحدهای درسی بدون تداخل از روی گزارش ۲۷۲، مشاهده برنامه کلاس‌ها، اساتید و راهنمای کامل سیستم گلستان دانشگاه رازی.",
  },
  twitter: {
    card: "summary_large_image",
    title: "دستیار هوشمند دانشگاه رازی",
    description:
      "دستیار هوش مصنوعی دانشجویان دانشگاه رازی کرمانشاه برای انتخاب واحد، برنامه کلاسی و گزارش‌های گلستان.",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "دستیار هوشمند دانشگاه رازی",
      inLanguage: "fa-IR",
      description:
        "دستیار هوشمند دانشجویان دانشگاه رازی کرمانشاه برای پیش‌انتخاب واحد، برنامه کلاس‌ها و راهنمای گلستان",
    },
    {
      "@type": "WebApplication",
      name: "دستیار هوشمند دانشگاه رازی",
      url: SITE_URL,
      applicationCategory: "EducationalApplication",
      operatingSystem: "All",
      inLanguage: "fa-IR",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IRR",
      },
      provider: {
        "@type": "CollegeOrUniversity",
        name: "دانشگاه رازی کرمانشاه",
        url: "https://razi.ac.ir",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}