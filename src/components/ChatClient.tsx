"use client";

import { useState, useRef, ChangeEvent, useEffect, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import styles from "@/app/page.module.css";

interface Message {
  sender: "user" | "bot";
  text: string;
  imagePreviews?: string[];
}

interface SelectedImage {
  id: string;
  data: string;
  preview: string;
  name: string;
  mimeType: string;
}

type GuideKey = "schedule" | "registration" | "professors" | "locations";

interface GuideCardItem {
  key: GuideKey;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  samples: string[];
}

const GUIDE_CARDS: GuideCardItem[] = [
  {
    key: "schedule",
    icon: "📅",
    title: "برنامه هفتگی کلاس‌ها",
    subtitle: "مشاهده منظم روز، ساعت و امتحان درس‌ها",
    description:
      "برای اطلاع از زمان برگزاری کلاس‌ها و تاریخ امتحانات این نیمسال، کافی است نام درس، روز هفته یا نام گروه آموزشی خود را بپرسید.",
    bullets: [
      "می‌توانید لیست کلاس‌های یک روز مشخص (مثلاً شنبه یا دوشنبه) را بخواهید.",
      "در پاسخ‌ها ساعت دقیق، هفته زوج/فرد، نام استاد و تاریخ امتحان پایان‌ترم مشخص می‌شود.",
    ],
    samples: [
      "برنامه کلاس‌های روز دوشنبه گروه ریاضی چیاست؟",
      "ساعت کلاس و تاریخ امتحان ساختمان داده‌ها کی هست؟",
    ],
  },
  {
    key: "registration",
    icon: "📚",
    title: "کمک به انتخاب واحد",
    subtitle: "تحلیل گزارش ۲۷۲ و چینش واحدها بدون تداخل",
    description:
      "برای دریافت دقیق‌ترین برنامه پیش‌انتخاب واحد (بدون تداخل ساعت کلاس و امتحان پایان‌ترم)، هنگام ارسال پیام حتماً ۳ مورد زیر را بفرستید:",
    bullets: [
      "نام و نام خانوادگی خودتان را بنویسید.",
      "رشته تحصیلی‌تان را دقیق مشخص کنید (مثلاً علوم کامپیوتر، ریاضی، آمار، فیزیک یا زیست).",
      "عکس یا اسکرین‌شات گزارش ۲۷۲ گلستان را با دکمه سنجاق (📎) پیوست کنید (امکان انتخاب چند عکس هم‌زمان وجود دارد).",
    ],
    samples: [
      "سلام، دانشجوی رشته علوم کامپیوتر هستم؛ عکس گزارش ۲۷۲ رو فرستادم، لطفاً برام پیش‌انتخاب واحد بدون تداخل بچین.",
      "سلام، دانشجوی رشته فیزیک هستم و می‌خوام برای انتخاب واحد این ترم راهنماییم کنی.",
    ],
  },
  {
    key: "professors",
    icon: "👨‍🏫",
    title: "اساتید دانشکده",
    subtitle: "جستجوی نام اساتید، دروس و ساعات ارائه",
    description:
      "برای اینکه بدانید یک استاد در این ترم چه درس‌هایی ارائه داده و در چه روزها و ساعت‌هایی کلاس دارد، کافی است نام یا نام خانوادگی استاد را بپرسید.",
    bullets: [
      "نیازی به نوشتن کد درس نیست؛ فقط نام خانوادگی استاد کافی است.",
      "تمامی گروه‌های ارائه‌شده، ساعات کلاس و مکان برگزاری همان استاد نمایش داده می‌شود.",
    ],
    samples: [
      "استاد پارسایی این ترم چه درس‌هایی داره و ساعت ارائه‌شون کی هست؟",
      "دکتر زرین قلم این ترم چه کلاس‌هایی ارائه داده؟",
    ],
  },
  {
    key: "locations",
    icon: "🏫",
    title: "مکان و شماره کلاس‌ها",
    subtitle: "پیدا کردن شماره اتاق، سایت و آزمایشگاه‌ها",
    description:
      "برای پیدا کردن شماره اتاق، سالن، سایت کامپیوتر یا آزمایشگاه هر درس، نام درس (و در صورت داشتن چند گروه، شماره گروه یا نام استاد) را بپرسید.",
    bullets: [
      "شماره کلاس، آزمایشگاه یا سایت دانشجویان تحصیلات تکمیلی دقیقاً مطابق گلستان اعلام می‌شود.",
      "اگر درسی جلسه حل تمرین جداگانه داشته باشد، مکان هر دو جلسه نمایش داده می‌شود.",
    ],
    samples: [
      "کلاس درس اصول سیستم‌های عامل در کدام اتاق برگزار میشه؟",
      "مکان برگزاری آزمایشگاه فیزیولوژی گیاهی گروه ۰۱ کجاست؟",
    ],
  },
];

export default function ChatClient() {
  const searchParams = useSearchParams();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const [activeGuide, setActiveGuide] = useState<GuideCardItem | null>(null);
  const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const chatContainerRef = useRef<HTMLDivElement | null>(null);

  // پشتیبانی از لینک‌های مستقیم دارای پارامتر ?q=... (مثلاً از صفحه راهنما)
  useEffect(() => {
    const presetQuery = searchParams.get("q");
    if (presetQuery && presetQuery.trim()) {
      setInput(presetQuery.trim());
      setTimeout(() => {
        textInputRef.current?.focus();
      }, 80);
    }
  }, [searchParams]);

  // همگام‌سازی تم و دکمه «شروع دوباره» با Header
  useEffect(() => {
    const savedTheme =
      (localStorage.getItem("theme") as "light" | "dark" | null) ||
      (document.documentElement.getAttribute("data-theme") as
        | "light"
        | "dark"
        | null);

    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }

    const handleThemeChange = (event: Event) => {
      const customEvent = event as CustomEvent<"light" | "dark">;
      if (customEvent.detail) {
        setTheme(customEvent.detail);
      }
    };

    const handleGlobalReset = (event: Event) => {
      event.preventDefault();
      setMessages([]);
      setInput("");
      setSelectedImages([]);
      setActiveGuide(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveGuide(null);
      }
    };

    window.addEventListener("theme-change", handleThemeChange);
    window.addEventListener("reset-chat", handleGlobalReset);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("theme-change", handleThemeChange);
      window.removeEventListener("reset-chat", handleGlobalReset);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // اسکرول هوشمند فقط داخل کادر چت و فقط زمانی که پیام‌ها صفحه را پر کنند
  useEffect(() => {
    if (messages.length > 0 && chatContainerRef.current) {
      const container = chatContainerRef.current;
      if (container.scrollHeight > container.clientHeight) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth",
        });
      }
    }
  }, [messages, loading]);

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList = Array.from(files);
    const validImageFiles = fileList.filter((f) =>
      f.type.startsWith("image/")
    );

    if (validImageFiles.length === 0) {
      alert("لطفاً فقط فایل تصویری (PNG, JPG, ...) انتخاب کنید.");
      return;
    }

    validImageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const base64Data = result.split(",")[1];
        setSelectedImages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            data: base64Data,
            preview: result,
            name: file.name,
            mimeType: file.type,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });

    e.target.value = "";
  };

  const handleRemoveImage = (idToRemove: string) => {
    setSelectedImages((prev) => prev.filter((img) => img.id !== idToRemove));
  };

  const handleUseSamplePrompt = (sampleText: string) => {
    setInput(sampleText);
    setActiveGuide(null);
    setTimeout(() => {
      textInputRef.current?.focus();
    }, 60);
  };

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText !== undefined ? queryText : input;

    if ((!textToSend.trim() && selectedImages.length === 0) || loading) return;

    const currentImages = [...selectedImages];
    const displayUserText =
      textToSend.trim() ||
      `📄 تعداد ${currentImages.length} تصویر (گزارش ۲۷۲ / برنامه کلاسی) جهت بررسی ارسال شد.`;

    const userMessage: Message = {
      sender: "user",
      text: displayUserText,
      imagePreviews: currentImages.map((img) => img.preview),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (queryText === undefined) setInput("");
    setSelectedImages([]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend.trim(),
          images: currentImages.map((img) => ({
            data: img.data,
            mimeType: img.mimeType,
          })),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: data.error || "خطایی در پردازش اطلاعات رخ داد.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "خطای شبکه! لطفاً اتصال اینترنت را بررسی کنید.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSendMessage();
  };

  const renderBotIcon = (size: "large" | "small") => {
    const iconSize = size === "large" ? 36 : 20;
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="3" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </svg>
    );
  };

  const renderUserIcon = () => (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );

  return (
    <div
      className={`${styles.container} ${
        messages.length > 0 ? styles.containerChatActive : ""
      }`}
      data-theme={theme}
      dir="rtl"
    >
      <div
        ref={chatContainerRef}
        className={`${styles.mainContent} ${
          messages.length > 0 ? styles.mainContentChatActive : ""
        }`}
      >
        {messages.length === 0 ? (
          <div className={styles.welcomeSection}>
            <div className={styles.botAvatar}>{renderBotIcon("large")}</div>

            <h1 className={styles.welcomeTitle}>
              سلام! من دستیار هوشمند دانشگاه رازی هستم.
            </h1>
            <p className={styles.welcomeSubtitle}>
              در چت بات دانشگاه رازی می‌توانید برای پیش‌انتخاب واحد، پرسیدن
              برنامه کلاس‌ها، امتحانات و کدهای گلستان سؤال بپرسید.
            </p>

            <h2 className={styles.tipLabel}>
              <span aria-hidden="true">📌</span> برای راهنمایی موارد زیر روی هر
              کدام کلیک کنید
            </h2>

            <div className={styles.cardsGrid}>
              {GUIDE_CARDS.map((card) => (
                <button
                  key={card.key}
                  type="button"
                  className={styles.card}
                  onClick={() => setActiveGuide(card)}
                >
                  <div className={styles.cardIcon} aria-hidden="true">
                    {card.icon}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.subtitle}</p>
                </button>
              ))}
            </div>

            <div className={styles.suggestionsTitle}>نمونه سوالات سریع:</div>
            <div className={styles.chipsRow}>
              <button
                type="button"
                className={styles.chip}
                onClick={() =>
                  handleSendMessage("کلاس‌های روز شنبه چه ساعتی هستند؟")
                }
              >
                کلاس‌های روز شنبه چه ساعتی هستند؟
              </button>
              <button
                type="button"
                className={styles.chip}
                onClick={() =>
                  handleSendMessage("برای انتخاب واحد رشته ریاضی کمکم کن")
                }
              >
                برای انتخاب واحد رشته ریاضی کمکم کن
              </button>
            </div>
          </div>
        ) : (
          <div
            className={styles.chatFeed}
            role="log"
            aria-live="polite"
            aria-busy={loading}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.sender === "user" ? styles.userRow : styles.botRow
                }
              >
                {msg.sender === "user" && (
                  <div className={`${styles.feedAvatar} ${styles.userAvatar}`}>
                    {renderUserIcon()}
                  </div>
                )}

                {msg.sender === "bot" && (
                  <div className={styles.feedAvatar}>
                    {renderBotIcon("small")}
                  </div>
                )}

                <div
                  className={
                    msg.sender === "user" ? styles.userBubble : styles.botBubble
                  }
                >
                  {msg.imagePreviews && msg.imagePreviews.length > 0 && (
                    <div className={styles.sentImagesGrid}>
                      {msg.imagePreviews.map((src, imgIdx) => (
                        <img
                          key={imgIdx}
                          src={src}
                          alt={`تصویر ارسالی ${imgIdx + 1}`}
                          className={styles.sentImageThumb}
                        />
                      ))}
                    </div>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className={styles.botRow}>
                <div className={styles.feedAvatar}>
                  {renderBotIcon("small")}
                </div>
                <div className={`${styles.botBubble} ${styles.loadingBubble}`}>
                  در حال بررسی اطلاعات و تنظیم پاسخ بدون تداخل...
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ================= بخش کادر ارسال پیام ================= */}
      <div className={styles.chatComposer}>
        {selectedImages.length > 0 && (
          <div className={styles.selectedImagesBar}>
            <span className={styles.selectedImagesCount}>
              تصاویر پیوست‌شده ({selectedImages.length}):
            </span>
            {selectedImages.map((img) => (
              <div key={img.id} className={styles.selectedImageChip}>
                <img
                  src={img.preview}
                  alt={img.name}
                  className={styles.selectedImagePreview}
                />
                <span className={styles.selectedImageName}>{img.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveImage(img.id)}
                  title="حذف این تصویر"
                  aria-label={`حذف تصویر ${img.name}`}
                  className={styles.removeImageBtn}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <form className={styles.inputContainer} onSubmit={handleFormSubmit}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageSelect}
            accept="image/*"
            multiple
            style={{ display: "none" }}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
            className={styles.attachBtn}
            title="پیوست تصاویر گزارش ۲۷۲ گلستان (امکان انتخاب همزمان چند عکس)"
            aria-label="پیوست تصویر گزارش ۲۷۲"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
            </svg>
          </button>

          <input
            ref={textInputRef}
            type="text"
            className={styles.inputBox}
            aria-label="پیام به چت بات و دستیار هوشمند دانشگاه رازی"
            placeholder="پیام خود را بنویسید یا عکس‌های گزارش ۲۷۲ را آپلود کنید..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            type="submit"
            className={styles.sendBtn}
            disabled={loading}
            title="ارسال پیام"
            aria-label="ارسال پیام"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          </button>
        </form>

        <p className={styles.footerNote}>
          پاسخ‌ها بر اساس اطلاعات رسمی دروس و قوانین بدون تداخل تولید می‌شوند.
        </p>
      </div>

      {/* ================= پنجره مودال راهنمای کارت‌ها ================= */}
      {activeGuide && (
        <div
          className={styles.modalOverlay}
          onClick={() => setActiveGuide(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
        >
          <div
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <span className={styles.guideRedBadge}>راهنما</span>
                <h2 id="guide-modal-title" className={styles.modalTitle}>
                  <span aria-hidden="true">{activeGuide.icon}</span>{" "}
                  {activeGuide.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className={styles.modalCloseBtn}
                aria-label="بستن راهنما"
              >
                ✕
              </button>
            </div>

            <div className={styles.modalBody}>
              <p className={styles.modalDesc}>{activeGuide.description}</p>

              <ul className={styles.modalBullets}>
                {activeGuide.bullets.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>

              <div className={styles.samplesSection}>
                <div className={styles.samplesHeader}>
                  <span>نمونه سوال:</span>
                  <span className={styles.samplesHint}>
                    (برای قرار دادن در کادر پیام کلیک کنید)
                  </span>
                </div>
                <div className={styles.samplesList}>
                  {activeGuide.samples.map((sample, sIdx) => (
                    <button
                      key={sIdx}
                      type="button"
                      className={styles.sampleQuestionBtn}
                      onClick={() => handleUseSamplePrompt(sample)}
                    >
                      «{sample}»
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}