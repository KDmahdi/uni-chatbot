# Razi University AI Assistant (دستیار هوشمند دانشگاه رازی)

[![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Turso](https://img.shields.io/badge/Database-Turso%20LibSQL-4FF8D2?style=flat-square&logo=sqlite&logoColor=black)](https://turso.tech/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel)](https://uni-chatbot-one.vercel.app/)

An intelligent, multimodal academic assistant and course-scheduling platform built for **Razi University of Kermanshah (Faculty of Science)**. Powered by **Next.js**, **Turso (LibSQL)**, **Weighted RAG**, and a **Hybrid Self-Learning Semantic Cache**, the system helps students generate conflict-free course schedules from Golestan Report 272 screenshots, query weekly class and exam timetables, look up faculty offerings, and navigate Golestan reports and processes with sub-second response times.

- **Live Application:** [https://uni-chatbot-one.vercel.app](https://uni-chatbot-one.vercel.app)
- **Interactive Guide & FAQ:** [https://uni-chatbot-one.vercel.app/guide](https://uni-chatbot-one.vercel.app/guide)

---

## Key Features

- **Multimodal Pre-Registration Planner (Report 272 Vision Analysis):** Accepts single or multiple screenshots of a student's Golestan Report 272 (*تطبیق دروس دانشجو برای فارغ‌التحصیلی*), identifies previously passed courses (`grade >= 10`), filters active semester offerings from the `courses` database, and constructs conflict-free 16–20 unit schedules checking both weekly class hours (including even/odd weeks) and final exam timestamps.
- **Hybrid Self-Learning Semantic Cache (`qa_cache`):** Normalizes Persian/Arabic characters, converts Persian numerals to ASCII digits, strips elongation (*tatweel*), and evaluates a weighted similarity score combining character bigrams (Dice coefficient), meaningful keyword overlap (Jaccard index), and strict numeric token matching. Queries matching at `>= 85%` similarity return immediately with **zero LLM token consumption**, while newly validated answers automatically populate the cache.
- **Weighted Golestan RAG Engine:** Indexes 46 official Golestan reports (38) and interactive processes (8) with student aliases, domain keywords, and related-code graph traversal to deliver accurate administrative guidance without hallucination.
- **Multi-Provider LLM Routing & Failover:** Routes text and multimodal vision workloads across **OpenRouter** and **Google Gemini** with automatic provider fallback to ensure high availability.
- **Real-Time Course & Faculty Querying:** Enables natural-language lookup of course schedules by weekday, professor name, course title, room/laboratory location, and final exam date.
- **Admin Data Ingestion Portal (`/admin`):** Provides a dedicated interface for administrators to upload and synchronize semester course schedules into Turso.
- **Technical SEO & Structured Data (`/guide`):** Includes server-rendered metadata, Google `FAQPage`, `WebApplication`, and `WebSite` JSON-LD schemas, dynamic `sitemap.xml` and `robots.txt` generation, live search filtering, and one-click prompt copying.
- **Responsive RTL UI with Theme Synchronization:** Mobile-first right-to-left interface featuring synchronized Light/Dark mode across routes, locked internal chat scrolling, and multi-image attachment previews.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework & Runtime** | Next.js (App Router) / Node.js 20+ | Full-stack React framework with SSR and API Route Handlers |
| **Language** | TypeScript 5.x | End-to-end static typing across frontend, RAG, and API layers |
| **Styling & UI** | CSS Modules & Responsive RTL CSS | Scoped component styling, mobile-first layout, and Light/Dark themes |
| **Database & Edge Storage** | Turso (LibSQL / SQLite Edge) | Persistent storage for semester `courses` and self-learning `qa_cache` |
| **AI & Vision Providers** | Google Gemini & OpenRouter | Multimodal image analysis (Report 272) and conversational reasoning |
| **Retrieval & Caching** | Custom Weighted RAG & Hybrid Cache | Golestan code lookup and zero-token Persian semantic caching |
| **Deployment & SEO** | Vercel & Google Search Console | Serverless production hosting, dynamic sitemaps, and JSON-LD indexing |

---

## Directory Tree

```text
uni-chatbot/
├── public/                                   # Static assets, icons, and Search Console verification files
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── admin.module.css              # Scoped styles for the admin dashboard
│   │   │   └── page.tsx                      # Admin UI for uploading semester course JSON data
│   │   ├── api/
│   │   │   ├── admin/                        # Protected admin endpoints for database updates
│   │   │   └── chat/
│   │   │       └── route.ts                  # Core chat API: semantic cache, RAG, and LLM orchestration
│   │   ├── guide/
│   │   │   ├── GuideClient.tsx               # Interactive guide, live search, FAQ accordion, and prompt copier
│   │   │   ├── guide.module.css              # Scoped styles for the guide and FAQ page
│   │   │   └── page.tsx                      # Server component with SEO metadata and FAQPage JSON-LD
│   │   ├── globals.css                       # Global CSS variables, theme tokens, and RTL typography
│   │   ├── layout.tsx                        # Root layout with global SEO metadata, JSON-LD, Header, and Footer
│   │   ├── page.module.css                   # Scoped styles for the main chat workspace and guide cards
│   │   ├── page.tsx                          # Main conversational UI and multi-image uploader
│   │   ├── robots.ts                         # Dynamic robots.txt rule generator
│   │   └── sitemap.ts                        # Dynamic sitemap.xml generator for search engines
│   ├── components/
│   │   ├── Footer/
│   │   │   ├── Footer.module.css             # Responsive four-column footer styles
│   │   │   └── Footer.tsx                    # Institutional links, faculties, and contact details
│   │   └── Header/
│   │       ├── Header.module.css             # Sticky pill-navigation bar and mobile drawer styles
│   │       └── Header.tsx                    # Navigation capsule, theme switcher, and session reset
│   ├── data/
│   │   ├── golestan_reports_processes.json   # Structured dataset of 46 Golestan reports and processes
│   │   └── qa_seed.json                      # 73+ pre-seeded university and Golestan FAQ entries
│   └── lib/
│       ├── golestanRag.ts                    # Weighted keyword, code, and related-entity retrieval engine
│       └── qaCache.ts                        # Persian text normalizer, hybrid similarity scorer, and Turso sync
├── .env.local                                # Local environment variables (excluded from version control)
├── next.config.ts                            # Next.js configuration
├── package.json                              # Project dependencies and lifecycle scripts
└── tsconfig.json                             # TypeScript compiler configuration
```

---

## Setup & Run Commands

### 1. Prerequisites

- **Node.js:** `>= 20.0.0`
- **Package Manager:** `npm` (or `pnpm` / `yarn`)
- **Cloud Accounts:** A [Turso](https://turso.tech/) database instance and API keys for [Google AI Studio (Gemini)](https://aistudio.google.com/) and/or [OpenRouter](https://openrouter.ai/).

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone [https://github.com/KDmahdi/uni-chatbot.git](https://github.com/KDmahdi/uni-chatbot.git)
cd uni-chatbot
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory and configure the required variables:

```bash
TURSO_DATABASE_URL="libsql://your-database-name.turso.io"
TURSO_AUTH_TOKEN="your-turso-auth-token"
GEMINI_API_KEY="your-google-gemini-api-key"
OPENROUTER_API_KEY="your-openrouter-api-key"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

| Variable | Required | Description |
| :--- | :---: | :--- |
| `TURSO_DATABASE_URL` | Yes | Connection URL for the Turso LibSQL database storing `courses` and `qa_cache` |
| `TURSO_AUTH_TOKEN` | Yes | Read/write authentication token for the Turso database |
| `GEMINI_API_KEY` | Yes | Google Gemini API key used for multimodal Report 272 analysis and fallback generation |
| `OPENROUTER_API_KEY` | Yes | OpenRouter API key used for primary text and multimodal model routing |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical base URL used by `sitemap.ts`, `robots.ts`, and OpenGraph metadata |

### 4. Development & Production Build

Start the local development server (automatically initializes `qa_cache` in Turso and seeds `src/data/qa_seed.json`):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Build and start the production server:

```bash
npm run build
npm run start
```

---

## Usage Snippets & Examples

### Text & Golestan RAG Query (`POST /api/chat`)

Send a natural-language question regarding Golestan codes, university portals, or course schedules. If a match exceeds the `0.85` hybrid similarity threshold in `qa_cache`, the response is returned directly from Turso without invoking an external LLM.

**Request:**

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "کارت امتحان پایان ترم از چه گزارشی بگیرم؟",
    "images": []
  }'
```

**Response:**

```json
{
  "reply": "🔢 **کد و نوع:** گزارش شماره **428** — **برنامه امتحان پایان ترم دانشجو**\n📌 **کاربرد:** برای مشاهده تاریخ، ساعت و جزئیات امتحانات پایان‌ترم و دریافت کارت ورود به جلسه امتحان استفاده می‌شه (چون «گزارش» هست فقط جهت مشاهده و چاپه).\n🔗 **کدهای مرتبط:** گزارش **73** (برنامه هفتگی امتحان) و گزارش **206** (برنامه امتحانات دروس)."
}
```

### Multimodal Pre-Registration Request (`POST /api/chat`)

Attach one or more Base64-encoded screenshots of Golestan Report 272 along with the student's major to receive a conflict-free course schedule:

```ts
const response = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    message: "دانشجوی رشته علوم کامپیوتر هستم؛ لطفاً بین ۱۶ تا ۲۰ واحد بدون تداخل کلاسی و امتحانی پیشنهاد بده.",
    images: [
      {
        data: "<base64-encoded-report-272-image>",
        mimeType: "image/png",
      },
    ],
  }),
});

const data: { reply: string } = await response.json();
console.log(data.reply);
```

---

## Architecture, API Reference & License Notes

### Request Processing Pipeline

1. **Input Normalization & Cache Lookup:** Incoming text queries without image attachments are normalized (`qaCache.ts`) and scored against `qa_cache` in Turso. Queries scoring `>= 0.85` return immediately (`0` tokens).
2. **Weighted RAG Context Injection:** For uncached queries, `golestanRag.ts` retrieves matching Golestan reports/processes and related codes, while `courses` records matching the user's intent are queried from Turso.
3. **Multimodal & LLM Generation:** If images are attached (Report 272) or no cache hit occurs, the prompt and structured context are routed to the multimodal/text LLM pipeline with automatic provider failover.
4. **Self-Learning Persistence:** Validated non-image responses are persisted into `qa_cache` for future zero-token retrieval.

### Exposed Application Routes

| Route | Method | Access | Description |
| :--- | :--- | :--- | :--- |
| `/` | `GET` | Public | Main conversational assistant and multimodal Report 272 uploader |
| `/guide` | `GET` | Public | SEO-indexed user guide, Golestan code reference table, and interactive FAQ |
| `/admin` | `GET` | Restricted | Administrative portal for uploading and updating semester course datasets |
| `/api/chat` | `POST` | Public | Core inference endpoint handling semantic caching, RAG, and vision analysis |
| `/sitemap.xml` | `GET` | Public | Dynamically generated XML sitemap for search engine crawlers |
| `/robots.txt` | `GET` | Public | Crawler access rules disallowing `/admin` and `/api/` |

### Author & License

- **Author & Maintainer:** Mahdi Hashemi — B.Sc. in Computer Science, Razi University of Kermanshah
- **License:** Proprietary / All Rights Reserved (`Unlicensed / Private Repository` unless otherwise specified by the author)
