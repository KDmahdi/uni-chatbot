import type { Metadata } from "next";
import {
  ALL_COURSES,
  COURSES_META,
  getAllDepartments,
} from "@/lib/coursesData";
import CoursesClient from "./CoursesClient";
import { SITE_URL } from "@/app/layout";

export const metadata: Metadata = {
  title: "برنامه دروس و اساتید دانشکده علوم دانشگاه رازی",
  description:
    "لیست کامل دروس ارائه‌شده، برنامه هفتگی کلاس‌ها، نام اساتید، شماره اتاق‌ها و تاریخ امتحانات پایان‌ترم دانشکده علوم دانشگاه رازی کرمانشاه در نیمسال اول ۱۴۰۵-۱۴۰۶.",
  alternates: {
    canonical: "/courses",
  },
};

export default function CoursesPage() {
  const departments = getAllDepartments();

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
            name: "برنامه دروس دانشکده علوم",
            item: `${SITE_URL}/courses`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: `دروس ارائه‌شده ${COURSES_META.faculty} ${COURSES_META.university}`,
        numberOfItems: ALL_COURSES.length,
        itemListElement: ALL_COURSES.slice(0, 50).map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${c.course_name} (گروه ${c.group}) - ${c.instructors.join("، ")}`,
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
      <CoursesClient
        courses={ALL_COURSES}
        departments={departments}
        term={COURSES_META.term}
        faculty={COURSES_META.faculty}
      />
    </>
  );
}