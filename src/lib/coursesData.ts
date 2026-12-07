import rawCoursesData from "@/data/razi_courses_1405-1406_term1.json";

export interface CourseSession {
  kind: string;
  is_tutorial: boolean;
  day: string;
  start: string;
  end: string;
  week: string | null;
  location: string | null;
}

export interface CourseExam {
  date: string | null;
  start: string | null;
  end: string | null;
}

export interface CourseRecord {
  id: string;
  course_code: string;
  group: string;
  course_name: string;
  department: string;
  units: {
    total: number;
    practical: number;
  };
  instructors: string[];
  gender: string;
  capacity: number;
  enrolled: number;
  waitlist: number;
  sessions: CourseSession[];
  exam: CourseExam | null;
  notes: string | null;
}

export interface DepartmentSummary {
  slug: string;
  name: string;
  count: number;
}

const KNOWN_SLUGS: Record<string, string> = {
  "گروه زیست شناسی": "biology",
  "گروه زیست‌شناسی": "biology",
  "گروه ریاضی": "mathematics",
  "گروه علوم کامپیوتر": "computer-science",
  "گروه آمار": "statistics",
  "گروه فیزیک": "physics",
  "گروه شیمی": "chemistry",
};

function makeDepartmentSlug(deptName: string, index: number): string {
  const trimmed = deptName.trim();
  if (KNOWN_SLUGS[trimmed]) {
    return KNOWN_SLUGS[trimmed];
  }
  return `department-${index + 1}`;
}

export const COURSES_META = {
  university: rawCoursesData.university,
  faculty: rawCoursesData.faculty,
  term: rawCoursesData.term,
  totalSections: rawCoursesData.total_sections,
};

export const ALL_COURSES = rawCoursesData.courses as CourseRecord[];

export function getAllDepartments(): DepartmentSummary[] {
  const counts = new Map<string, number>();
  for (const c of ALL_COURSES) {
    const dept = c.department?.trim() || "سایر گروه‌ها";
    counts.set(dept, (counts.get(dept) || 0) + 1);
  }

  return Array.from(counts.entries()).map(([name, count], idx) => ({
    slug: makeDepartmentSlug(name, idx),
    name,
    count,
  }));
}

export function getDepartmentBySlug(slug: string): DepartmentSummary | undefined {
  return getAllDepartments().find((d) => d.slug === slug);
}

export function getCoursesByDepartmentName(deptName: string): CourseRecord[] {
  return ALL_COURSES.filter((c) => c.department?.trim() === deptName);
}