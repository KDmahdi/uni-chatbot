"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import styles from "./guide.module.css";
import {
  CATEGORIES,
  FEATURE_CARDS,
  GOLESTAN_CODES,
  FAQ_ITEMS,
  CategoryId,
  toPersianDigits,
} from "@/data/guideData";

export default function GuideClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(["faq-1", "faq-2"]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2500);
  };

  const handleCopyPrompt = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      triggerToast("نمونه سؤال کپی شد! می‌توانید در صفحه گفتگو Paste کنید.");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      triggerToast("نمونه سؤال کپی شد! می‌توانید در صفحه گفتگو Paste کنید.");
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFeatures = useMemo(() => {
    return FEATURE_CARDS.filter((card) => {
      const matchesCategory =
        activeCategory === "all" || card.category === activeCategory;
      const matchesSearch =
        !normalizedQuery ||
        card.title.toLowerCase().includes(normalizedQuery) ||
        card.subtitle.toLowerCase().includes(normalizedQuery) ||
        card.description.toLowerCase().includes(normalizedQuery) ||
        card.samplePrompt.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, normalizedQuery]);

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((faq) => {
      const matchesCategory =
        activeCategory === "all" ||
        faq.category === "all" ||
        faq.category === activeCategory;
      const matchesSearch =
        !normalizedQuery ||
        faq.question.toLowerCase().includes(normalizedQuery) ||
        faq.answer.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, normalizedQuery]);

  const showGolestanTable =
    (activeCategory === "all" || activeCategory === "golestan") &&
    (!normalizedQuery ||
      GOLESTAN_CODES.some(
        (item) =>
          item.code.includes(normalizedQuery) ||
          toPersianDigits(item.code).includes(normalizedQuery) ||
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.usage.toLowerCase().includes(normalizedQuery)
      ));

  return (
    <div className={styles.pageWrapper}>
      {/* ================= ۱. بخش Hero و جستجوی زنده ================= */}
      <section className={styles.heroSection}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContainer}>
          <nav aria-label="مسیر صفحه" className={styles.breadcrumb}>
            <Link href="/">صفحه اصلی (گفتگو)</Link>
            <span aria-hidden="true">/</span>
            <span className={styles.breadcrumbCurrent}>
              راهنما و سوالات متداول
            </span>
          </nav>

          <div className={styles.heroBadge}>
            <span>راهنمای جامع دانشجویان دانشگاه رازی</span>
          </div>

          <h1 className={styles.heroTitle}>
            راهنمای استفاده از{" "}
            <span className={styles.heroHighlight}>
              چت بات و دستیار هوشمند دانشگاه رازی
            </span>
          </h1>

          <p className={styles.heroSubtitle}>
            آموزش گام‌به‌گام <strong>پیش‌انتخاب واحد بدون تداخل</strong> با
            تحلیل گزارش ۲۷۲، استعلام{" "}
            <strong>برنامه هفتگی کلاس‌ها و امتحانات</strong>، جستجوی اساتید و
            مرجع سریع <strong>کد گزارش‌ها و پردازش‌های گلستان</strong>.
          </p>

          {/* کادر جستجو */}
          <div className={styles.searchWrapper}>
            <svg
              className={styles.searchIcon}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در راهنما... مثلاً: پیش‌انتخاب واحد، گزارش ۲۷۲، کارت امتحان، استاد"
              className={styles.searchInput}
              aria-label="جستجو در راهنما و سوالات متداول"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className={styles.clearBtn}
              >
                پاک کردن
              </button>
            )}
          </div>

          {/* تب‌های دسته‌بندی */}
          <div className={styles.filterPillsRow}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`${styles.filterPill} ${
                  activeCategory === cat.id ? styles.filterPillActive : ""
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.contentContainer}>
        {/* ================= ۲. شروع کار در ۳ گام ساده ================= */}
        <section aria-labelledby="steps-heading" className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <h2 id="steps-heading" className={styles.sectionTitle}>
              شروع کار در ۳ گام ساده
            </h2>
            <p className={styles.sectionDesc}>
              نحوه تعامل سریع با دستیار هوشمند برای دریافت دقیق‌ترین پاسخ‌های
              آموزشی
            </p>
          </div>

          <div className={styles.stepsGrid}>
            <article className={styles.stepCard}>
              <div className={styles.stepTop}>
                <div className={styles.stepIconBox} aria-hidden="true">
                  💬
                </div>
                <span className={styles.stepNumber}>۰۱</span>
              </div>
              <h3>پرسش به زبان ساده یا پیوست گزارش</h3>
              <p>
                سؤال خود را درباره برنامه کلاس‌ها، اساتید یا کدهای گلستان
                بنویسید؛ و برای پیش‌انتخاب واحد، عکس <strong>گزارش ۲۷۲</strong>{" "}
                را با دکمه سنجاق (📎) پیوست کنید.
              </p>
            </article>

            <article className={styles.stepCard}>
              <div className={styles.stepTop}>
                <div className={styles.stepIconBox} aria-hidden="true">
                  ⚙️
                </div>
                <span className={styles.stepNumber}>۰۲</span>
              </div>
              <h3>تطبیق داده‌ها و بررسی تداخل‌ها</h3>
              <p>
                سیستم هوشمند، دروس پاس‌شده و باقی‌مانده شما را با لیست دروس
                ارائه‌شده ترم جاری تطبیق داده و تداخل ساعت کلاس و تاریخ امتحان را
                بررسی می‌کند.
              </p>
            </article>

            <article className={styles.stepCard}>
              <div className={styles.stepTop}>
                <div className={styles.stepIconBox} aria-hidden="true">
                  ✅
                </div>
                <span className={styles.stepNumber}>۰۳</span>
              </div>
              <h3>دریافت برنامه پیشنهادی و پاسخ دقیق</h3>
              <p>
                پیشنهاد بهینه انتخاب واحد (۱۶ تا ۲۰ واحد بدون تداخل)، شماره اتاق
                کلاس‌ها یا کد دقیق گزارش گلستان را در چند ثانیه دریافت کنید.
              </p>
            </article>
          </div>
        </section>

        {/* ================= ۳. امکانات کلیدی و نمونه دستورات ================= */}
        {filteredFeatures.length > 0 && (
          <section
            aria-labelledby="features-heading"
            className={styles.sectionBlock}
          >
            <div className={styles.sectionHeader}>
              <h2 id="features-heading" className={styles.sectionTitle}>
                امکانات کلیدی و نمونه سوالات آماده
              </h2>
              <p className={styles.sectionDesc}>
                روی هر نمونه سؤال کلیک کنید تا متن آن کپی شود و در صفحه گفتگو
                استفاده کنید
              </p>
            </div>

            <div className={styles.featuresGrid}>
              {filteredFeatures.map((item) => (
                <article key={item.id} className={styles.featureCard}>
                  <div>
                    <div className={styles.featureHeader}>
                      <span className={styles.featureBadge}>{item.badge}</span>
                      <h3>{item.title}</h3>
                      <span className={styles.featureSubtitle}>
                        {item.subtitle}
                      </span>
                    </div>

                    <p className={styles.featureDesc}>{item.description}</p>

                    <ul className={styles.featureBullets}>
                      {item.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.promptBoxWrapper}>
                    <span className={styles.promptLabel}>
                      نمونه سؤال (کلیک برای کپی):
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(item.samplePrompt)}
                      className={styles.copyPromptBtn}
                    >
                      <span className={styles.promptText}>
                        «{item.samplePrompt}»
                      </span>
                      <span className={styles.copyTag}>کپی</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ================= ۴. باکس ویژه پیش‌انتخاب واحد هوشمند ================= */}
        {(activeCategory === "all" || activeCategory === "registration") && (
          <section
            aria-labelledby="prereg-spotlight"
            className={styles.spotlightBox}
          >
            <div className={styles.spotlightGrid}>
              <div className={styles.spotlightContent}>
                <span className={styles.spotlightTag}>
                  راهنمای پیش‌انتخاب واحد هوشمند
                </span>
                <h2 id="prereg-spotlight">
                  چگونه بهترین برنامه ترم را بدون تداخل دریافت کنیم؟
                </h2>
                <p>
                  برای اینکه دستیار هوشمند بتواند دقیق‌ترین ترکیب درسی را بر اساس
                  چارت و دروس ارائه‌شده این ترم برایتان بچیند، هنگام ارسال پیام در
                  صفحه گفتگو این ۳ نکته را رعایت کنید:
                </p>

                <div className={styles.miniTipsGrid}>
                  <div className={styles.miniTipCard}>
                    <strong>۱. مشخص کردن رشته تحصیلی</strong>
                    <span>
                      نام رشته خود (مثلاً علوم کامپیوتر، ریاضی، فیزیک، آمار یا
                      زیست) را بنویسید تا فقط دروس مرتبط فیلتر شوند.
                    </span>
                  </div>
                  <div className={styles.miniTipCard}>
                    <strong>۲. پیوست گزارش ۲۷۲ (تطبیق دروس)</strong>
                    <span>
                      اسکرین‌شات خوانا از صفحات گزارش ۲۷۲ گلستان بفرستید تا
                      درس‌های پاس‌شده دوباره پیشنهاد نشوند.
                    </span>
                  </div>
                  <div className={styles.miniTipCard}>
                    <strong>۳. اعلام محدودیت‌های شخصی</strong>
                    <span>
                      اگر روزی را می‌خواهید خالی بماند یا سقف واحد خاصی (مثلاً ۱۸
                      واحد) مدنظرتان است، در پیام بنویسید.
                    </span>
                  </div>
                </div>
              </div>

              <div className={styles.spotlightPreview}>
                <div className={styles.previewHeader}>
                  <span className={styles.previewDot} aria-hidden="true" />
                  <span>خروجی نمونه موتور کنترل تداخل</span>
                </div>
                <div className={styles.previewRows}>
                  <div className={styles.previewRow}>
                    <span>وضعیت دروس گذرانده‌شده</span>
                    <strong>بررسی‌شده از گزارش ۲۷۲ ✓</strong>
                  </div>
                  <div className={styles.previewRow}>
                    <span>تداخل ساعت کلاس‌های هفتگی</span>
                    <strong>صفر (بررسی زوج و فرد) ✓</strong>
                  </div>
                  <div className={styles.previewRow}>
                    <span>تداخل تاریخ امتحانات پایان‌ترم</span>
                    <strong>بدون هم‌زمانی امتحان ✓</strong>
                  </div>
                  <div
                    className={`${styles.previewRow} ${styles.previewRowSuccess}`}
                  >
                    <span>پکیج پیشنهادی ترم</span>
                    <strong>۱۸ واحد آماده ثبت در گلستان</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= ۵. جدول مرجع سریع کدهای گلستان ================= */}
        {showGolestanTable && (
          <section
            aria-labelledby="golestan-codes-heading"
            className={styles.sectionBlock}
          >
            <div className={styles.sectionHeader}>
              <h2 id="golestan-codes-heading" className={styles.sectionTitle}>
                مرجع سریع پرکاربردترین کدهای سیستم گلستان
              </h2>
              <p className={styles.sectionDesc}>
                علاوه بر این کدها، نام هر ۴۶ گزارش و پردازش گلستان را می‌توانید
                مستقیماً در چت‌بات بپرسید
              </p>
            </div>

            <div className={styles.tableWrapper}>
              <table className={styles.codesTable}>
                <thead>
                  <tr>
                    <th>کد</th>
                    <th>نوع</th>
                    <th>عنوان در سیستم گلستان</th>
                    <th>کاربرد اصلی برای دانشجو</th>
                  </tr>
                </thead>
                <tbody>
                  {GOLESTAN_CODES.map((row) => (
                    <tr key={row.code}>
                      <td>
                        <span className={styles.codeBadge}>
                          {toPersianDigits(row.code)}
                        </span>
                      </td>
                      <td>
                        <span
                          className={
                            row.kind === "پردازش"
                              ? styles.kindProcess
                              : styles.kindReport
                          }
                        >
                          {row.kind}
                        </span>
                      </td>
                      <td className={styles.codeTitleCell}>{row.title}</td>
                      <td>{row.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ================= ۶. سوالات متداول (FAQ Accordion دسترس‌پذیر برای گوگل) ================= */}
        <section
          aria-labelledby="faq-heading"
          id="faq-section"
          className={styles.sectionBlock}
        >
          <div className={styles.sectionHeaderRow}>
            <div>
              <h2 id="faq-heading" className={styles.sectionTitle}>
                سوالات متداول دانشجویان (FAQ)
              </h2>
              <p className={styles.sectionDesc}>
                پاسخ به پرسش‌های پرتکرار درباره نحوه عملکرد و قوانین استفاده
              </p>
            </div>
            <span className={styles.faqCount}>
              نمایش {toPersianDigits(filteredFaqs.length)} پرسش و پاسخ
            </span>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className={styles.emptyBox}>
              <strong>موردی مطابق با جستجوی شما یافت نشد.</strong>
              <p>
                عبارت دیگری را جستجو کنید یا فیلتر دسته‌بندی را روی «همه موارد»
                بگذارید.
              </p>
            </div>
          ) : (
            <div className={styles.faqList}>
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqIds.includes(faq.id);
                const triggerId = `${faq.id}-trigger`;
                const panelId = `${faq.id}-panel`;

                return (
                  <div
                    key={faq.id}
                    className={`${styles.faqItem} ${
                      isOpen ? styles.faqItemOpen : ""
                    }`}
                  >
                    <h3 className={styles.faqHeading}>
                      <button
                        id={triggerId}
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className={styles.faqTrigger}
                      >
                        <span>{faq.question}</span>
                        <span className={styles.faqChevron} aria-hidden="true">
                          ▼
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={styles.faqAnswer}
                      hidden={!isOpen}
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ================= ۷. کارت دعوت به شروع گفتگو (CTA) ================= */}
        <section className={styles.ctaBanner}>
          <div className={styles.ctaText}>
            <h2>آماده شروع گفتگو با دستیار هوشمند هستید؟</h2>
            <p>
              همین حالا وارد محیط گفتگو شوید، برنامه کلاس‌ها را بپرسید یا برای
              پیش‌انتخاب واحد اقدام کنید.
            </p>
          </div>
          <Link href="/" className={styles.ctaButton}>
            ورود به محیط گفتگو و مشاوره
          </Link>
        </section>
      </div>

      {/* پیام شناور کپی شدن نمونه سوال */}
      {toastMessage && (
        <div className={styles.toast} role="status" aria-live="polite">
          ✓ {toastMessage}
        </div>
      )}
    </div>
  );
}