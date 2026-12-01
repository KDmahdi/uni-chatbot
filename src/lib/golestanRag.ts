import golestanData from "@/data/golestan_reports_processes.json";

export interface GolestanItem {
  id: string;
  code: string;
  kind: "گزارش" | "پردازش" | string;
  title: string;
  aliases: string[];
  category: string;
  description: string;
  keywords: string[];
  related_codes: string[];
  sources: string[];
}

const ALL_ITEMS: GolestanItem[] = (golestanData.items || []) as GolestanItem[];

// تبدیل اعداد فارسی/عربی به انگلیسی و یکسان‌سازی حروف و نیم‌فاصله
export function normalizeGolestanText(text: string): string {
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

  return String(text || "")
    .replace(/[۰-۹]/g, (d) => String(persianDigits.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)))
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ") // تبدیل نیم‌فاصله به فاصله معمولی
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function findRelevantGolestanItems(userQuery: string): GolestanItem[] {
  const cleanQuery = normalizeGolestanText(userQuery);
  if (!cleanQuery) return [];

  const stopWords = new Set([
    "گزارش", "پردازش", "کد", "شماره", "چند", "چنده", "چیست", "چیه", "کدام",
    "کدوم", "میخوام", "می", "خواهم", "بزنم", "بگیرم", "ببینم", "کنم", "انجام",
    "بدم", "برای", "در", "از", "به", "با", "را", "رو", "من", "تو", "گلستان",
    "سیستم", "دانشگاه", "رازی", "لطفاً", "لطفا", "سلام", "راهنمایی", "چطور", "چگونه"
  ]);

  const tokens = cleanQuery
    .split(/[\s،؟?.,!()\-_/]+/)
    .filter((w) => w.length > 1 && !stopWords.has(w));

  // استخراج اعداد داخل پیام کاربر (مثلاً اگر مستقیماً پرسید "گزارش 428 چیه؟")
 const queryNumbers: string[] = cleanQuery.match(/\d+/g) || [];

  if (tokens.length === 0 && queryNumbers.length === 0) {
    return [];
  }

  const scored = ALL_ITEMS.map((item) => {
    let score = 0;

    const normCode = normalizeGolestanText(item.code);
    const normTitle = normalizeGolestanText(item.title);
    const normAliases = normalizeGolestanText((item.aliases || []).join(" "));
    const normKeywords = normalizeGolestanText((item.keywords || []).join(" "));
    const normDesc = normalizeGolestanText(`${item.category} ${item.description}`);

    // ۱. تطابق مستقیم شماره گزارش یا پردازش (بالاترین اولویت)
    if (queryNumbers.includes(normCode)) {
      score += 25;
    }

    // ۲. تطابق عبارت کامل عنوان در پیام کاربر
    if (normTitle.length > 3 && cleanQuery.includes(normTitle)) {
      score += 15;
    }

    // ۳. امتیازدهی وزن‌دار روی کلمات کلیدی پیام کاربر
    for (const token of tokens) {
      if (normTitle.includes(token)) score += 6;
      if (normAliases.includes(token)) score += 5;
      if (normKeywords.includes(token)) score += 4;
      if (normDesc.includes(token)) score += 2;
    }

    return { item, score };
  });

  const topMatches = scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((entry) => entry.item);

  if (topMatches.length === 0) {
    return [];
  }

  // ۴. واکشی هوشمند کدهای مرتبط (related_codes) برای پاسخ جامع‌تر
  const resultMap = new Map<string, GolestanItem>();
  for (const match of topMatches) {
    resultMap.set(match.code, match);
  }

  for (const match of topMatches.slice(0, 2)) {
    for (const relCode of match.related_codes || []) {
      if (resultMap.size >= 7) break;
      if (!resultMap.has(relCode)) {
        const relatedItem = ALL_ITEMS.find((i) => i.code === relCode);
        if (relatedItem) {
          resultMap.set(relatedItem.code, relatedItem);
        }
      }
    }
  }

  return Array.from(resultMap.values());
}