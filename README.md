# RecruiterMind AI — Elite X

Intelligent candidate discovery and ranking dashboard with real authentication, persistent per-user data, and AI-powered deep file analysis (PDF/DOCX/CSV/XLSX resumes — not just structured JSON).

## ✨ Features

- 🔐 **Real authentication** — Supabase email/password auth. Every candidate you upload is private to your account (enforced by Postgres Row Level Security, not just hidden in the UI).
- 🧠 **Job Intelligence** — parses a pasted job description into hard/soft skills, seniority, domain expertise, and hiring priorities.
- 🏆 **Candidate Rankings** — 9-factor weighted scoring engine with full score breakdowns.
- 📄 **Deep AI Analysis** — upload actual resumes (PDF, DOCX, CSV, XLSX, TXT, JSON). Text is extracted client-side, then a Gemini-powered Edge Function reads and structures it — not just keyword/random fallback.
- 💬 **Universal Copilot** — a real conversational AI (Gemini), not keyword-matched templates. It has live context of your job + candidates and can also just... talk, like a general assistant.
- 🔍 **Hidden Talent Detection**, ⚖️ **Comparison**, 🛡️ **Honeypot Detection**, 📂 **Bulk Data Extractor** (large structured JSONL dataset browsing/export) — all from the original build.

## 🛠️ Tech Stack

- React 19 + TypeScript + Vite 7, Tailwind CSS v4
- **Supabase**: Auth, Postgres (with RLS), Edge Functions (Deno)
- **Gemini API** (`gemini-2.5-flash`) for resume extraction + the Copilot — called only from Edge Functions, never from the browser
- `pdfjs-dist`, `mammoth`, `papaparse`, `xlsx` for client-side multi-format text extraction
- Framer Motion, Recharts, Lucide icons

## 🚀 Setup — do this once

### 1. Get a Gemini API key
1. Go to **aistudio.google.com/apikey**
2. Sign in → **Create API key** → copy it
3. Keep it somewhere safe for now — **never paste it into your code or .env files**, it only goes into Supabase secrets (step 4 below)

### 2. Create a Supabase project
1. Go to **supabase.com** → New project (free tier is fine)
2. Once created, go to **Project Settings → API** and copy:
   - `Project URL` → goes into `VITE_SUPABASE_URL`
   - `anon public` key → goes into `VITE_SUPABASE_ANON_KEY`
3. Copy `.env.example` to `.env.local` and fill those two in

### 3. Run the database migration
1. In the Supabase dashboard → **SQL Editor → New query**
2. Paste the entire contents of `supabase/migrations/0001_init.sql`
3. Run it. This creates the `candidates`, `job_intelligence`, and `copilot_*` tables with Row Level Security already enabled — every row is locked to its owner automatically.
4. Go to **Authentication → Providers** and make sure **Email** is enabled (it is by default). You can turn off "Confirm email" under Auth settings if you want signup to work instantly without email verification, while testing.

### 4. Deploy the Edge Functions + set your Gemini key as a secret
You'll need the Supabase CLI: `npm install -g supabase`

```bash
supabase login
supabase link --project-ref your-project-ref      # find this in your project URL
supabase secrets set GEMINI_API_KEY=your-real-key-here
supabase functions deploy extract-candidate
supabase functions deploy copilot-chat
```

This is the **only** place your Gemini key should ever exist outside Google's own dashboard. It never touches your frontend bundle, your `.env` files, or git.

### 5. Install and run
```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/ (single self-contained HTML file)
```

### 6. Deploying to Netlify
Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in your Netlify site settings (Site configuration → Environment variables) — same values as your `.env.local`. The build command stays `npm run build`, publish directory `dist`.

## 📁 Project Structure

```
src/
├── components/       # Layout (now with sign-out), UI primitives
├── data/              # Sample/demo candidate dataset
├── engines/           # Core scoring/ranking logic (scoring.ts)
├── lib/               # Supabase client singleton
├── pages/             # One file per screen, including new Auth.tsx
├── services/          # candidateExtraction.ts — talks to the Edge Functions
├── store/             # AppContext (app state) + AuthContext (Supabase auth)
├── utils/             # fileParser.ts (PDF/DOCX/CSV/XLSX/TXT → text), exportUtils, indexedDB
└── workers/           # Web Worker for streaming bulk JSONL processing

supabase/
├── migrations/0001_init.sql        # tables + Row Level Security policies
└── functions/
    ├── extract-candidate/index.ts  # Gemini-powered deep resume analysis
    └── copilot-chat/index.ts       # Gemini-powered universal chat assistant
```

## ⚠️ Notes & Known Limitations

- **Two different upload paths exist on purpose.** The Dashboard's "Deep AI Analysis" uploader (PDF/DOCX/CSV/XLSX/TXT) is for individual real resumes — each one goes through Gemini and feeds directly into the scoring engine. The separate **Data Extractor** page is unrelated — it's a bulk browser for huge, already-structured `.jsonl` datasets (100K+ rows) using a Web Worker + IndexedDB, and intentionally still expects that specific JSONL shape rather than free-form resumes.
- **Gemini API calls cost money** (small, but non-zero) per resume analyzed and per Copilot message. Keep an eye on usage in Google AI Studio if you're uploading a lot of files.
- **CSV/XLSX rows are each analyzed as a separate "candidate."** If your spreadsheet has 50 rows, expect 50 Gemini calls — useful for real bulk resume-row data, less useful if your spreadsheet isn't really one-row-per-candidate.
- **Confirm-email may block first login.** If you didn't disable "Confirm email" in Supabase Auth settings, new accounts need to click the email link before signing in.
- `npm install` may show one moderate/high audit warning from the `xlsx` package — this is a known, long-standing advisory in the SheetJS community-maintained npm release and is low-risk for a client-side, no-server-upload use case like this one.

## 📄 License

Personal/educational project — add a license of your choice before making the repo public if needed.
