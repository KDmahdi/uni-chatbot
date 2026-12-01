import { turso } from "@/lib/turso";
import qaSeedData from "@/data/qa_seed.json";

interface CachedQA {
  id: number;
  question: string;
  normalized_question: string;
  answer: string;
  hit_count: number;
}

interface SeedEntry {
  questions: string[];
  answer: string;
}

const SEED_ENTRIES: SeedEntry[] = qaSeedData as SeedEntry[];
const SIMILARITY_THRESHOLD = 0.85; // آستانه اطمینان ۸۵ درصد
let isTableInitialized = false;

// نرمال‌سازی متن فارسی، اعداد و حذف کشیدگی حروف (مثلاً سلاااام -> سلام)
export function normalizeForCache(text: string): string {
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

  return String(text || "")
    .replace(/[۰-۹]/g, (d) => String(persianDigits.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)))
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/([آ-یa-zA-Z])\1{2,}/g, "$1")
    .replace(/[؟?!.,،؛:"'()\-_/]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

// ساخت خودکار جدول qa_cache در Turso و همگام‌سازی یکجا با فایل qa_seed.json
async function ensureQaCacheTable(): Promise<void> {
  if (isTableInitialized) return;

  await turso.execute(`
    CREATE TABLE IF NOT EXISTS qa_cache (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      normalized_question TEXT NOT NULL UNIQUE,
      answer TEXT NOT NULL,
      source TEXT DEFAULT 'auto',
      hit_count INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const statements: { sql: string; args: string[] }[] = [];

  for (const entry of SEED_ENTRIES) {
    for (const q of entry.questions) {
      const cleanQ = q.trim();
      const norm = normalizeForCache(cleanQ);
      if (!norm) continue;

      statements.push({
        sql: `INSERT INTO qa_cache (question, normalized_question, answer, source)
              VALUES (?, ?, ?, 'seed')
              ON CONFLICT(normalized_question) DO UPDATE SET
                question = excluded.question,
                answer = excluded.answer
              WHERE qa_cache.source = 'seed'`,
        args: [cleanQ, norm, entry.answer],
      });
    }
  }

  if (statements.length > 0) {
    await turso.batch(statements, "write");
  }

  isTableInitialized = true;
}

// محاسبه شباهت دو رشته با ترکیب دایس کاراکتری و تطابق کلمات کلیدی و اعداد
function calculateHybridSimilarity(normA: string, normB: string): number {
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;

  // ۱. کنترل دقیق اعداد (جلوگیری از اشتباه گرفتن گزارش ۴۲۸ با ۴۰۳ یا درس‌های مختلف)
  const numsA: string[] = normA.match(/\d+/g) || [];
  const numsB: string[] = normB.match(/\d+/g) || [];
  if (numsA.length > 0 || numsB.length > 0) {
    if (numsA.length !== numsB.length) return 0;
    const sortedA = [...numsA].sort().join(",");
    const sortedB = [...numsB].sort().join(",");
    if (sortedA !== sortedB) return 0;
  }

  // ۲. شباهت کاراکتری (Bigram Dice)
  const getBigrams = (str: string) => {
    const map = new Map<string, number>();
    for (let i = 0; i < str.length - 1; i++) {
      const bg = str.slice(i, i + 2);
      map.set(bg, (map.get(bg) || 0) + 1);
    }
    return map;
  };

  const bgA = getBigrams(normA);
  const bgB = getBigrams(normB);
  let intersection = 0;
  for (const [bg, countA] of bgA.entries()) {
    const countB = bgB.get(bg) || 0;
    intersection += Math.min(countA, countB);
  }
  const totalBigrams = Math.max(1, normA.length - 1 + (normB.length - 1));
  const diceScore = (2 * intersection) / totalBigrams;

  // ۳. تطابق کلمات کلیدی معنادار
  const fillerWords = new Set([
    "چیه", "چیست", "هست", "است", "کی", "کجاست", "کجا", "چه", "لطفاً", "لطفا",
    "بگو", "میشه", "می", "شود", "برای", "در", "از", "به", "با", "را", "رو",
    "من", "تو", "این", "آن", "ترم", "گزارش", "پردازش", "کلاس", "درس"
  ]);

  const tokensA = normA.split(" ").filter((w) => w.length > 1 && !fillerWords.has(w));
  const tokensB = normB.split(" ").filter((w) => w.length > 1 && !fillerWords.has(w));

  if (tokensA.length === 0 && tokensB.length === 0) {
    return diceScore;
  }

  if (tokensA.length === 0 || tokensB.length === 0) {
    return diceScore * 0.7;
  }

  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  let commonTokens = 0;
  for (const t of setA) {
    if (setB.has(t)) commonTokens++;
  }
  const unionSize = new Set([...setA, ...setB]).size;
  const tokenJaccard = unionSize > 0 ? commonTokens / unionSize : 0;

  return diceScore * 0.45 + tokenJaccard * 0.55;
}

// جستجوی سوال کاربر در جدول qa_cache
export async function findCachedAnswer(
  userMessage: string
): Promise<{ answer: string; similarity: number; matchedQuestion: string } | null> {
  try {
    await ensureQaCacheTable();

    const normQuery = normalizeForCache(userMessage);
    if (normQuery.length < 2) return null;

    const result = await turso.execute(
      "SELECT id, question, normalized_question, answer, hit_count FROM qa_cache"
    );

    let bestMatch: CachedQA | null = null;
    let bestScore = 0;

    for (const row of result.rows) {
      const candidate = row as unknown as CachedQA;
      const score = calculateHybridSimilarity(
        normQuery,
        candidate.normalized_question
      );
      if (score > bestScore) {
        bestScore = score;
        bestMatch = candidate;
      }
    }

    if (bestMatch && bestScore >= SIMILARITY_THRESHOLD) {
      turso
        .execute({
          sql: "UPDATE qa_cache SET hit_count = hit_count + 1 WHERE id = ?",
          args: [bestMatch.id],
        })
        .catch(() => {});

      return {
        answer: bestMatch.answer,
        similarity: Math.round(bestScore * 100),
        matchedQuestion: bestMatch.question,
      };
    }

    return null;
  } catch (err) {
    console.warn("⚠️ خطا در خواندن کش هوشمند Turso:", err);
    return null;
  }
}

// ذخیره خودکار سوال و جواب جدید در دیتابیس
export async function saveToQaCache(
  userMessage: string,
  botReply: string
): Promise<void> {
  try {
    const cleanQuestion = userMessage.trim();
    const normQuestion = normalizeForCache(cleanQuestion);

    if (
      normQuestion.length < 2 ||
      cleanQuestion.length > 260 ||
      !botReply ||
      botReply.includes("خطا") ||
      botReply.includes("پاسخگو نیستند")
    ) {
      return;
    }

    await ensureQaCacheTable();

    await turso.execute({
      sql: `INSERT OR IGNORE INTO qa_cache (question, normalized_question, answer, source) VALUES (?, ?, ?, 'auto')`,
      args: [cleanQuestion, normQuestion, botReply],
    });
  } catch (err) {
    console.warn("⚠️ خطا در ذخیره خودکار پاسخ در qa_cache:", err);
  }
}