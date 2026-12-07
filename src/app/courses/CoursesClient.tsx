"use client";

import { useState, useMemo, useDeferredValue } from "react";
import Link from "next/link";
import styles from "./courses.module.css";
import type { CourseRecord, DepartmentSummary } from "@/lib/coursesData";
import { toPersianDigits } from "@/data/guideData";

interface Props {
  courses: CourseRecord[];
  departments: DepartmentSummary[];
  term: string;
  faculty: string;
  activeDepartment?: DepartmentSummary;
}

export default function CoursesClient({
  courses,
  departments,
  term,
  faculty,
  activeDepartment,
}: Props) {
  const [search, setSearch] = useState("");
  const [dayFilter, setDayFilter] = useState<string>("all");
  const deferredSearch = useDeferredValue(search);

  const days = ["all", "شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه"];

  const filteredCourses = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesDay =
        dayFilter === "all" ||
        course.sessions.some((s) => s.day?.includes(dayFilter));

      const matchesQuery =
        !q ||
        course.course_name.toLowerCase().includes(q) ||
        course.course_code.includes(q) ||
        toPersianDigits(course.course_code).includes(q) ||
        course.department.toLowerCase().includes(q) ||
        course.instructors.some((inst) => inst.toLowerCase().includes(q));

      return matchesDay && matchesQuery;
    });
  }, [courses, dayFilter, deferredSearch]);

  return (
    <div className={styles.wrapper}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <nav aria-label="مسیر صفحه" className={styles.breadcrumb}>
            <Link href="/">صفحه اصلی (چت بات)</Link>
            <span aria-hidden="true">/</span>
            {activeDepartment ? (
              <>
                <Link href="/courses">برنامه دروس دانشکده علوم</Link>
                <span aria-hidden="true">/</span>
                <span>{activeDepartment.name}</span>
              </>
            ) : (
              <span>برنامه دروس و اساتید {faculty}</span>
            )}
          </nav>

          <h1 className={styles.title}>
            {activeDepartment
              ? `برنامه دروس و اساتید ${activeDepartment.name} دانشگاه رازی`
              : `لیست دروس ارائه‌شده و برنامه اساتید ${faculty} دانشگاه رازی`}
          </h1>

          <p className={styles.subtitle}>
            جدول کامل دروس ارائه‌شده در <strong>{toPersianDigits(term)}</strong>{" "}
            شامل نام استاد، روز و ساعت کلاس، شماره اتاق و تاریخ امتحان پایان‌ترم
            برای برنامه‌ریزی انتخاب واحد بدون تداخل.
          </p>

          <div className={styles.deptLinksRow}>
            <Link
              href="/courses"
              className={`${styles.deptChip} ${
                !activeDepartment ? styles.deptChipActive : ""
              }`}
            >
              همه گروه‌ها (
              {toPersianDigits(departments.reduce((a, b) => a + b.count, 0))})
            </Link>
            {departments.map((dept) => (
              <Link
                key={dept.slug}
                href={`/courses/${dept.slug}`}
                className={`${styles.deptChip} ${
                  activeDepartment?.slug === dept.slug
                    ? styles.deptChipActive
                    : ""
                }`}
              >
                {dept.name} ({toPersianDigits(dept.count)})
              </Link>
            ))}
          </div>

          <div className={styles.searchRow}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجوی نام درس، کد درس یا نام خانوادگی استاد..."
              aria-label="جستجوی درس یا استاد"
              className={styles.searchInput}
            />
          </div>

          <div className={styles.daysRow}>
            {days.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDayFilter(d)}
                className={`${styles.dayPill} ${
                  dayFilter === d ? styles.dayPillActive : ""
                }`}
              >
                {d === "all" ? "همه روزهای هفته" : d}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.topInfo}>
          <span>
            تعداد کد ارائه یافت‌شده:{" "}
            <strong>{toPersianDigits(filteredCourses.length)}</strong> مورد
          </span>
          <Link href="/golestan-codes" className={styles.crossLink}>
            راهنمای کد گزارش‌های گلستان ←
          </Link>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>کد و گروه</th>
                <th>نام درس</th>
                <th>گروه آموزشی</th>
                <th>واحد</th>
                <th>استاد</th>
                <th>زمان و مکان کلاس</th>
                <th>امتحان پایان‌ترم</th>
                <th>چت بات</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course) => {
                const promptText = `جزئیات زمان کلاس، مکان و بررسی تداخل درس «${course.course_name}» گروه ${course.group} با استاد ${course.instructors.join("، ")} رو بگو.`;
                return (
                  <tr key={course.id}>
                    <td>
                      <span className={styles.codeTag}>
                        {toPersianDigits(course.course_code)}-
                        {toPersianDigits(course.group)}
                      </span>
                    </td>
                    <td className={styles.courseNameCell}>
                      {course.course_name}
                    </td>
                    <td>{course.department}</td>
                    <td>{toPersianDigits(course.units.total)}</td>
                    <td>
                      {course.instructors.length > 0
                        ? course.instructors.join("، ")
                        : "اعلام نشده"}
                    </td>
                    <td>
                      <div className={styles.sessionsList}>
                        {course.sessions.map((s, idx) => (
                          <div key={idx} className={styles.sessionLine}>
                            <strong>{s.day}</strong>{" "}
                            <span>
                              {toPersianDigits(s.start)} تا{" "}
                              {toPersianDigits(s.end)}
                            </span>
                            {s.week ? ` (${s.week})` : ""}
                            {s.location ? ` — ${s.location}` : ""}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td>
                      {course.exam?.date ? (
                        <div className={styles.examCell}>
                          <span>{toPersianDigits(course.exam.date)}</span>
                          <small>
                            {toPersianDigits(course.exam.start || "")} تا{" "}
                            {toPersianDigits(course.exam.end || "")}
                          </small>
                        </div>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <Link
                        href={`/?q=${encodeURIComponent(promptText)}`}
                        className={styles.botBtn}
                      >
                        بررسی با بات
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}