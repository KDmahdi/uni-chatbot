import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  COURSES_META,
  getAllDepartments,
  getCoursesByDepartmentName,
  getDepartmentBySlug,
} from "@/lib/coursesData";
import CoursesClient from "../CoursesClient";
import { SITE_URL } from "@/app/layout";

interface PageProps {
  params: Promise<{ department: string }>;
}

export async function generateStaticParams() {
  return getAllDepartments().map((dept) => ({
    department: dept.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { department } = await params;
  const dept = getDepartmentBySlug(department);

  if (!dept) {
    return { title: "گروه آموزشی یافت نشد" };
  }

  return {
    title: `برنامه دروس و اساتید ${dept.name} دانشگاه رازی`,
    description: `فهرست کامل دروس ارائه‌شده، برنامه کلاسی، نام اساتید و تاریخ امتحانات پایان‌ترم ${dept.name} دانشگاه رازی کرمانشاه (${COURSES_META.term}) برای انتخاب واحد بدون تداخل.`,
    alternates: {
      canonical: `/courses/${dept.slug}`,
    },
  };
}

export default async function DepartmentCoursesPage({ params }: PageProps) {
  const { department } = await params;
  const dept = getDepartmentBySlug(department);

  if (!dept) {
    notFound();
  }

  const departments = getAllDepartments();
  const deptCourses = getCoursesByDepartmentName(dept.name);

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
          {
            "@type": "ListItem",
            position: 3,
            name: dept.name,
            item: `${SITE_URL}/courses/${dept.slug}`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: `دروس ارائه‌شده ${dept.name} دانشگاه رازی`,
        numberOfItems: deptCourses.length,
        itemListElement: deptCourses.map((c, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${c.course_name} (گروه ${c.group}) - استاد ${c.instructors.join("، ")}`,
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
        courses={deptCourses}
        departments={departments}
        term={COURSES_META.term}
        faculty={COURSES_META.faculty}
        activeDepartment={dept}
      />
    </>
  );
}