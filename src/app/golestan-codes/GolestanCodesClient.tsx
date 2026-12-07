"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import styles from "./golestanCodes.module.css";
import { toPersianDigits } from "@/data/guideData";

export interface GolestanItem {
  id: string;
  code: string;
  kind: string;
  title: string;
  aliases: string[];
  category: string;
  description: string;
  keywords: string[];
  related_codes: string[];
  sources: string[];
}

interface Props {
  items: GolestanItem[];
  totalReports: number;
  totalProcesses: number;
}

export default function GolestanCodesClient({
  items,
  totalReports,
  totalProcesses,
}: Props) {
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<"all" | "گزارش" | "پردازش">(
    "all"
  );
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["all", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesKind = kindFilter === "all" || item.kind === kindFilter;
      const matchesCategory =
        categoryFilter === "all" || item.category === categoryFilter;
      const matchesSearch =
        !q ||
        item.code.includes(q) ||
        toPersianDigits(item.code).includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.aliases.some((a) => a.toLowerCase().includes(q)) ||
        item.keywords.some((k) => k.toLowerCase().includes(q));

      return matchesKind && matchesCategory && matchesSearch;
    });
  }, [items, kindFilter, categoryFilter, query]);

  return (
    <div className={styles.wrapper}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <nav aria-label="مسیر صفحه" className={styles.breadcrumb}>
            <Link href="/">صفحه اصلی (چت بات)</Link>
            <span aria-hidden="true">/</span>
            <Link href="/guide">راهنما</Link>
            <span aria-hidden="true">/</span>
            <span>کد گزارش‌ها و پردازش‌های گلستان</span>
          </nav>

          <h1 className={styles.title}>
            مرجع کامل کد گزارش‌ها و پردازش‌های سیستم گلستان
          </h1>
          <p className={styles.subtitle}>
            فهرست جامع <strong>{toPersianDigits(items.length)} کد کاربردی</strong>{" "}
            شامل {toPersianDigits(totalReports)} گزارش (مشاهده و چاپ) و{" "}
            {toPersianDigits(totalProcesses)} پردازش (فرم تعاملی) ویژه دانشجویان
            دانشگاه رازی و سراسر کشور.
          </p>

          <div className={styles.controlsRow}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو بر اساس شماره کد (مثلاً ۲۷۲، ۴۲۸، ۱۲۳۱۰) یا موضوع (کارت امتحان، شهریه، خوابگاه)..."
              aria-label="جستجوی کد گزارش یا پردازش گلستان"
              className={styles.searchInput}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className={styles.clearBtn}
              >
                پاک کردن
              </button>
            )}
          </div>

          <div className={styles.filtersGroup}>
            <div className={styles.pillRow}>
              {(["all", "گزارش", "پردازش"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKindFilter(k)}
                  className={`${styles.pill} ${
                    kindFilter === k ? styles.pillActive : ""
                  }`}
                >
                  {k === "all" ? "همه انواع" : k}
                </button>
              ))}
            </div>

            <div className={styles.pillRow}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`${styles.pill} ${
                    categoryFilter === cat ? styles.pillActive : ""
                  }`}
                >
                  {cat === "all" ? "همه دسته‌ها" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.metaBar}>
          <span>
            نمایش <strong>{toPersianDigits(filteredItems.length)}</strong> مورد
            از {toPersianDigits(items.length)} کد گلستان
          </span>
          <Link href="/courses" className={styles.crossLink}>
            مشاهده لیست دروس و اساتید این ترم ←
          </Link>
        </div>

        {filteredItems.length === 0 ? (
          <div className={styles.emptyCard}>
            <p>موردی مطابق با عبارت جستجوشده یافت نشد.</p>
          </div>
        ) : (
          <div className={styles.cardsGrid}>
            {filteredItems.map((item) => {
              const promptQuestion = `${item.kind} ${item.code} (${item.title}) در گلستان چیست و چه کاربردی دارد؟`;
              return (
                <article key={item.id} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <div className={styles.badges}>
                      <span className={styles.codeBadge}>
                        کد {toPersianDigits(item.code)}
                      </span>
                      <span
                        className={
                          item.kind === "پردازش"
                            ? styles.processBadge
                            : styles.reportBadge
                        }
                      >
                        {item.kind}
                      </span>
                      <span className={styles.catBadge}>{item.category}</span>
                    </div>
                  </div>

                  <h2 className={styles.cardTitle}>{item.title}</h2>
                  <p className={styles.cardDesc}>{item.description}</p>

                  {item.related_codes.length > 0 && (
                    <div className={styles.relatedRow}>
                      <span>کدهای مرتبط:</span>
                      {item.related_codes.map((rc) => (
                        <button
                          key={rc}
                          type="button"
                          onClick={() => setQuery(rc)}
                          className={styles.relatedChip}
                        >
                          {toPersianDigits(rc)}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className={styles.cardFooter}>
                    <Link
                      href={`/?q=${encodeURIComponent(promptQuestion)}`}
                      className={styles.askBotLink}
                    >
                      پرسش جزئیات از چت بات ←
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}