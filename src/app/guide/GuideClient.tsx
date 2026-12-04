"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import styles from "./guide.module.css";

type CategoryId = "all" | "registration" | "schedule" | "golestan" | "privacy";

interface FeatureCardItem {
  id: string;
  category: Exclude<CategoryId, "all">;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  samplePrompt: string;
}

interface GolestanQuickCode {
  code: string;
  kind: "گزارش" | "پردازش";
  title: string;
  usage: string;
}

interface FaqItem {
  id: string;
  category: CategoryId;
  question: string;
  answer: string;
}

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "همه موارد" },
  { id: "registration", label: "پیش‌انتخاب واحد و گزارش ۲۷۲" },
  { id: "schedule", label: "برنامه کلاس‌ها، اساتید و مکان" },
  { id: "golestan", label: "کد گزارش‌ها و پردازش‌های گلستان" },
  { id: "privacy", label: "قوانین و حریم خصوصی" },
];

const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: "pre-registration",
    category: "registration",
    badge: "هوش مصنوعی چندوجهی",
    title: "پیش‌انتخاب واحد هوشمند (بدون تداخل)",
    subtitle: "تحلیل وضعیت تحصیلی و چیدمان بهینه واحدهای ترم",
    description:
      "با ارسال تصویر گزارش ۲۷۲ گلستان (تطبیق دروس برای فارغ‌التحصیلی) و اعلام رشته تحصیلی، دستیار دروس پاس‌شده را شناسایی کرده و از میان دروس ارائه‌شده ترم، ترکیبی بدون تداخل کلاسی و امتحانی پیشنهاد می‌دهد.",
    bullets: [
      "حذف خودکار دروسی که قبلاً با نمره قبولی گذرانده‌اید",
      "بررسی دقیق تداخل ساعت کلاس‌ها و تاریخ امتحانات پایان‌ترم",
    ],
    samplePrompt:
      "سلام، دانشجوی رشته علوم کامپیوتر هستم؛ عکس گزارش ۲۷۲ رو پیوست کردم، لطفاً بین ۱۶ تا ۲۰ واحد بدون تداخل برام پیش‌انتخاب واحد بچین.",
  },
  {
    id: "weekly-schedule",
    category: "schedule",
    badge: "استعلام سریع",
    title: "برنامه هفتگی کلاس‌ها و امتحانات",
    subtitle: "مشاهده روز، ساعت، هفته زوج/فرد و تاریخ امتحان",
    description:
      "بدون جستجو در فایل‌های PDF طولانی، برنامه برگزاری کلاس‌های هر روز هفته یا زمان دقیق برگزاری کلاس و تاریخ امتحان پایان‌ترم یک درس خاص را بپرسید.",
    bullets: [
      "نمایش تفکیک‌شده روز، ساعت شروع و پایان و زوج یا فرد بودن جلسات",
      "اعلام تاریخ و ساعت دقیق امتحان پایان‌ترم هر گروه درسی",
    ],
    samplePrompt:
      "برنامه کلاس‌های روز دوشنبه گروه ریاضی را به همراه نام استاد و تاریخ امتحان بنویس.",
  },
  {
    id: "faculty-rooms",
    category: "schedule",
    badge: "جستجوی هوشمند",
    title: "اساتید دانشکده و مکان کلاس‌ها",
    subtitle: "اطلاع از دروس ارائه‌شده اساتید و شماره اتاق‌ها",
    description:
      "فهرست دروس ارائه‌شده توسط هر استاد در نیم‌سال جاری را بررسی کنید و شماره دقیق کلاس، سایت کامپیوتر یا آزمایشگاه هر درس را در دانشکده پیدا کنید.",
    bullets: [
      "جستجوی سریع با نام یا نام خانوادگی استاد",
      "مشخص کردن شماره اتاق، آزمایشگاه و جلسات حل تمرین",
    ],
    samplePrompt:
      "استاد پارسایی این ترم چه درس‌هایی ارائه داده و کلاس‌هایشان در چه ساعت و اتاقی برگزار می‌شود؟",
  },
  {
    id: "golestan-codes",
    category: "golestan",
    badge: "مرجع گلستان",
    title: "راهنمای کد گزارش‌ها و پردازش‌های گلستان",
    subtitle: "یافتن سریع شماره گزارش یا پردازش برای هر کار اداری",
    description:
      "اگر نمی‌دانید برای گرفتن کارت امتحان، اعتراض به نمره، گواهی اشتغال به تحصیل، پرداخت شهریه یا خوابگاه باید چه کدی در گلستان وارد کنید، کافی است موضوع را به زبان ساده بپرسید.",
    bullets: [
      "تفکیک دقیق بین «گزارش» (مشاهده و چاپ) و «پردازش» (فرم تعاملی)",
      "معرفی کدهای مرتبط برای تکمیل فرآیند در سیستم گلستان",
    ],
    samplePrompt:
      "برای گرفتن کارت ورود به جلسه امتحان پایان‌ترم و اعتراض به نمره در گلستان چه کدهایی باید بزنم؟",
  },
];

const GOLESTAN_CODES: GolestanQuickCode[] = [
  {
    code: "272",
    kind: "گزارش",
    title: "تطبیق دروس دانشجو برای فارغ‌التحصیلی",
    usage: "مشاهده دروس پاس‌شده و باقی‌مانده (مناسب برای پیش‌انتخاب واحد)",
  },
  {
    code: "78",
    kind: "گزارش",
    title: "برنامه هفتگی دانشجو",
    usage: "مشاهده و چاپ جدول هفتگی کلاس‌های اخذشده در ترم جاری",
  },
  {
    code: "428",
    kind: "گزارش",
    title: "برنامه امتحان پایان‌ترم دانشجو",
    usage: "دریافت کارت ورود به جلسه و تاریخ امتحانات پایان‌ترم",
  },
  {
    code: "2099",
    kind: "گزارش",
    title: "کارنامه کلی دانشجو",
    usage: "مشاهده ریزنمرات تمام ترم‌ها و معدل کل",
  },
  {
    code: "12310",
    kind: "پردازش",
    title: "اطلاعات جامع دانشجو",
    usage: "بررسی دروس، نمرات هر ترم، معدل و وضعیت مالی/شهریه",
  },
  {
    code: "15390",
    kind: "پردازش",
    title: "درخواست تجدید نظر نمره",
    usage: "ثبت اعتراض به نمره اعلام‌شده دروس در بازه مجاز",
  },
  {
    code: "12460",
    kind: "پردازش",
    title: "درخواست گواهی اشتغال به تحصیل",
    usage: "ثبت درخواست صدور گواهی اشتغال به تحصیل و گواهی شهریه",
  },
  {
    code: "21120",
    kind: "پردازش",
    title: "پیشخوان خدمت",
    usage: "کارتابل مرکزی درخواست دفاع، مشکلات آموزشی، فارغ‌التحصیلی و انصراف",
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "all",
    question: "۱. دستیار هوشمند دانشگاه رازی چیست و چه خدماتی به دانشجویان ارائه می‌دهد؟",
    answer:
      "دستیار هوشمند دانشگاه رازی یک سامانه گفتگومحور مبتنی بر هوش مصنوعی است که به دانشجویان در زمینه پیش‌انتخاب واحد بدون تداخل، استعلام برنامه هفتگی کلاس‌ها و تاریخ امتحانات، جستجوی دروس اساتید، مکان‌یابی کلاس‌ها و یافتن کد گزارش‌ها و پردازش‌های سیستم گلستان کمک می‌کند.",
  },
  {
    id: "faq-2",
    category: "registration",
    question: "۲. گزارش ۲۷۲ گلستان چیست و چگونه برای پیش‌انتخاب واحد از آن استفاده کنم؟",
    answer:
      "گزارش ۲۷۲ در سیستم گلستان مربوط به «تطبیق دروس دانشجو برای فارغ‌التحصیلی» است و نشان می‌دهد کدام دروس را گذرانده‌اید و کدام دروس باقی مانده‌اند. برای پیش‌انتخاب واحد، از صفحات این گزارش اسکرین‌شات بگیرید، با دکمه سنجاق (📎) در صفحه اصلی آپلود کنید و رشته تحصیلی خود را بنویسید تا سیستم بر اساس دروس ارائه‌شده این ترم، بهترین انتخاب واحد بدون تداخل را پیشنهاد دهد.",
  },
  {
    id: "faq-3",
    category: "golestan",
    question: "۳. تفاوت بین «گزارش» و «پردازش» در سیستم گلستان چیست؟",
    answer:
      "«گزارش» معمولاً دارای کد ۲ تا ۴ رقمی است (مثل گزارش ۷۸، ۲۷۲ یا ۴۲۸) و فقط برای مشاهده و چاپ اطلاعات استفاده می‌شود. در مقابل، «پردازش» کد ۵ رقمی دارد (مثل پردازش ۱۲۳۱۰، ۱۵۳۹۰ یا ۲۱۱২০) و یک فرم تعاملی برای ثبت درخواست یا انجام عملیات در سامانه گلستان است.",
  },
  {
    id: "faq-4",
    category: "schedule",
    question: "۴. آیا اطلاعات برنامه کلاس‌ها، اساتید و تاریخ امتحانات به‌روز است؟",
    answer:
      "بله، پایگاه داده دروس بر اساس آخرین لیست ارائه‌شده در نیم‌سال تحصیلی دانشگاه رازی بارگذاری می‌شود. با این حال، از آنجا که در بازه حذف و اضافه ممکن است تغییرات لحظه‌ای در ظرفیت یا زمان برخی گروه‌ها اعمال شود، ملاک نهایی ثبت دروس همیشه سامانه جامع گلستان است.",
  },
  {
    id: "faq-5",
    category: "registration",
    question: "۵. آیا دستیار هوشمند تداخل ساعت کلاس‌ها و امتحانات پایان‌ترم را تشخیص می‌دهد؟",
    answer:
      "بله؛ در فرآیند پیش‌انتخاب واحد دو شرط اصلی بررسی می‌شود: نخست عدم هم‌پوشانی روز و ساعت کلاس‌های هفتگی (با در نظر گرفتن هفته‌های زوج و فرد) و دوم عدم هم‌زمانی تاریخ و ساعت امتحانات پایان‌ترم.",
  },
  {
    id: "faq-6",
    category: "privacy",
    question: "۶. وضعیت امنیت و حریم خصوصی تصاویر گزارش ۲۷۲ آپلودشده چگونه است؟",
    answer:
      "تصاویر کارنامه و گزارش ۲۷۲ صرفاً در همان لحظه برای استخراج دروس گذرانده‌شده و تحلیل انتخاب واحد پردازش می‌شوند و در پایگاه داده ذخیره نمی‌گردند. همچنین نیازی به وارد کردن نام کاربری یا رمز عبور گلستان نیست.",
  },
  {
    id: "faq-7",
    category: "privacy",
    question: "۷. در صورت مشاهده مغایرت در پاسخ‌ها چگونه آن را گزارش دهم؟",
    answer:
      "در پایین صفحه (بخش فوتر)، گزینه «گزارش خطا در پاسخ» قرار دارد که می‌توانید از طریق آن مورد مشاهده‌شده را ارسال کنید تا در کوتاه‌ترین زمان بررسی و اصلاح شود.",
  },
];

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
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.usage.toLowerCase().includes(normalizedQuery)
      ));

  return (
    <main className={styles.pageWrapper} dir="rtl">
      {/* ================= ۱. بخش Hero و جستجوی زنده ================= */}
      <section className={styles.heroSection}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContainer}>
          <nav aria-label="مسیر صفحه" className={styles.breadcrumb}>
            <Link href="/">صفحه اصلی (گفتگو)</Link>
            <span>/</span>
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
              دستیار هوشمند دانشگاه رازی
            </span>
          </h1>

          <p className={styles.heroSubtitle}>
            آموزش گام‌به‌گام <strong>پیش‌انتخاب واحد بدون تداخل</strong> با
            تحلیل گزارش ۲۷۲، استعلام <strong>برنامه هفتگی کلاس‌ها و امتحانات</strong>،
            جستجوی اساتید و مرجع سریع <strong>کد گزارش‌ها و پردازش‌های گلستان</strong>.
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
              نحوه تعامل سریع با دستیار هوشمند برای دریافت دقیق‌ترین پاسخ‌های آموزشی
            </p>
          </div>

          <div className={styles.stepsGrid}>
            <article className={styles.stepCard}>
              <div className={styles.stepTop}>
                <div className={styles.stepIconBox}>💬</div>
                <span className={styles.stepNumber}>۰۱</span>
              </div>
              <h3>پرسش به زبان ساده یا پیوست گزارش</h3>
              <p>
                سؤال خود را درباره برنامه کلاس‌ها، اساتید یا کدهای گلستان بنویسید؛
                و برای پیش‌انتخاب واحد، عکس <strong>گزارش ۲۷۲</strong> را با دکمه
                سنجاق (📎) پیوست کنید.
              </p>
            </article>

            <article className={styles.stepCard}>
              <div className={styles.stepTop}>
                <div className={styles.stepIconBox}>⚙️</div>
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
                <div className={styles.stepIconBox}>✅</div>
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
                  <span className={styles.previewDot} />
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
                        <span className={styles.codeBadge}>{row.code}</span>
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

        {/* ================= ۶. سوالات متداول (FAQ Accordion) ================= */}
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
              نمایش {filteredFaqs.length} پرسش و پاسخ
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
                return (
                  <div
                    key={faq.id}
                    className={`${styles.faqItem} ${
                      isOpen ? styles.faqItemOpen : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className={styles.faqTrigger}
                    >
                      <span>{faq.question}</span>
                      <span className={styles.faqChevron}>▼</span>
                    </button>
                    {isOpen && (
                      <div className={styles.faqAnswer}>{faq.answer}</div>
                    )}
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
    </main>
  );
}