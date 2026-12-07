import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
});

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://uni-chatbot-one.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "چت بات دانشگاه رازی | دستیار هوشمند انتخاب واحد، برنامه کلاس‌ها و گلستان",
    template: "%s | چت بات و دستیار هوشمند دانشگاه رازی",
  },
  description:
    "چت بات دانشگاه رازی و دستیار هوشمند دانشجویان دانشگاه رازی کرمانشاه؛ پیش‌انتخاب واحد بدون تداخل با تحلیل گزارش ۲۷۲ گلستان، استعلام برنامه هفتگی کلاس‌ها، تاریخ امتحانات، اساتید و کد گزارش‌های گلستان.",
  keywords: [
    "چت بات دانشگاه رازی",
    "دستیار هوشمند دانشگاه رازی",
    "دانشگاه رازی کرمانشاه",
    "انتخاب واحد دانشگاه رازی",
    "گزارش ۲۷۲ گلستان",
    "برنامه هفتگی کلاس های دانشگاه رازی",
    "کد گزارش های گلستان",
    "دانشکده علوم دانشگاه رازی",
  ],
  authors: [{ name: "مهدی هاشمی" }],
  creator: "مهدی هاشمی",
  applicationName: "چت بات و دستیار هوشمند دانشگاه رازی",
  category: "education",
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
    siteName: "چت بات و دستیار هوشمند دانشگاه رازی",
    title:
      "چت بات دانشگاه رازی | دستیار هوشمند انتخاب واحد و برنامه کلاسی",
    description:
      "چیدمان هوشمند واحدهای درسی بدون تداخل از روی گزارش ۲۷۲، مشاهده برنامه هفتگی کلاس‌ها، اساتید و راهنمای کامل سیستم گلستان دانشگاه رازی.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "چت بات و دستیار هوشمند دانشجویان دانشگاه رازی کرمانشاه",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "چت بات و دستیار هوشمند دانشگاه رازی",
    description:
      "چت بات هوش مصنوعی دانشجویان دانشگاه رازی کرمانشاه برای پیش‌انتخاب واحد، برنامه کلاسی و گزارش‌های گلستان.",
    images: ["/og-image.png"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "چت بات و دستیار هوشمند دانشگاه رازی",
      alternateName: [
        "چت بات دانشگاه رازی",
        "دستیار هوشمند دانشگاه رازی",
        "دستیار هوشمند دانشجویان دانشگاه رازی کرمانشاه",
      ],
      inLanguage: "fa-IR",
      description:
        "چت بات و دستیار هوشمند دانشجویان دانشگاه رازی کرمانشاه برای پیش‌انتخاب واحد، برنامه کلاس‌ها و راهنمای گلستان",
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: "چت بات و دستیار هوشمند دانشگاه رازی",
      alternateName: "چت بات دانشگاه رازی",
      url: SITE_URL,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires JavaScript",
      inLanguage: "fa-IR",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IRR",
      },
      creator: {
        "@type": "Person",
        name: "مهدی هاشمی",
      },
      about: {
        "@type": "CollegeOrUniversity",
        name: "دانشگاه رازی کرمانشاه",
        sameAs: "https://razi.ac.ir",
      },
    },
  ],
};

// اسکریپت سبک برای جلوگیری از پرش تم هنگام بارگذاری اولیه صفحه
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="appBody">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main className="appMain">{children}</main>
        <Footer />
      </body>
    </html>
  );
}