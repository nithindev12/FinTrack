# 💸 Spendly — Expense Tracker

Full-stack expense tracker: Vite + React, Clerk auth, Supabase database. Free forever. Mobile-first.

---

## 🤔 Clerk Tech Stack — Which One to Choose?

You saw Next.js, React, TanStack Start, Expo, iOS, JavaScript, Astro in the Clerk dashboard. **Choose React** ✅

| Option | What it is | Choose when |
|--------|-----------|------------|
| **React ✅** | Plain React SPA (what we built) | This project — Vite app, Vercel deploy |
| Next.js | React + server-side rendering | Need SEO or server API routes |
| TanStack Start | New React meta-framework | Advanced, still in beta |
| Expo | React Native for real mobile apps | Building iOS/Android app |
| iOS | Native Swift | Building with Xcode/Swift |
| JavaScript | Vanilla JS | Simple HTML sites |
| Astro | Static site builder | Blogs, marketing pages |

Click **React** in Clerk. You only need the **Publishable Key** from there — the rest is already wired up in this project.

---

## ✨ Features

- 📊 Dashboard — total, monthly, today's spend
- ➕ Add expenses with category, auto-selects today's date
- 📋 History with date-range filter (bank statement style)
- 📄 Download PDF reports
- 📱 Full mobile support — bottom tab navigation on phone
- 🔐 Clerk — Email, Google, Phone auth
- ☁️ Supabase — free PostgreSQL, unlimited rows

---

## 🆚 Why Supabase instead of Neon?

| | Neon | Supabase ✅ |
|--|------|------------|
| Free storage | 0.5 GB total | 500 MB files + **unlimited rows** |
| Free forever | Yes | Yes |
| Row limit | No (size-limited) | **None** |
| Dashboard | Good | Excellent |

Supabase free tier never expires and has no row limits — perfect for personal use forever.

---

## 🚀 Setup (10 mins total)

### 1. Install

```bash
cd spendly
npm install
```

### 2. Clerk (2 mins)

1. **clerk.com** → sign up → New Application
2. Enable: Email, Google, Phone (whatever you want)
3. When it asks tech stack → click **React**
4. Go to **API Keys** → copy the **Publishable Key** (`pk_test_...`)

### 3. Supabase (5 mins)

1. **supabase.com** → sign up (use GitHub) → New Project
2. Name: `spendly` | Region: `Southeast Asia (Singapore)` for India | Create
3. Wait ~60 seconds to provision
4. Go to **SQL Editor** → New Query → paste this → Run:

```sql
CREATE TABLE IF NOT EXISTS expenses (
  id          BIGSERIAL PRIMARY KEY,
  user_id     TEXT          NOT NULL,
  amount      NUMERIC(12,2) NOT NULL,
  description TEXT          NOT NULL,
  category    TEXT          NOT NULL DEFAULT 'Other',
  date        DATE          NOT NULL,
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_expenses_user_id ON expenses(user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(user_id, date DESC);
```

5. Go to **Settings** (gear icon) → **API** → copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon / public key** → `VITE_SUPABASE_ANON_KEY`

### 4. .env.local

```bash
cp .env.example .env.local
```

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
VITE_SUPABASE_URL=https://abcdefghij.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 5. Run

```bash
npm run dev
# Open http://localhost:5173
```

---

## 🌐 Deploy to Vercel

```bash
git init && git add . && git commit -m "init"
git remote add origin https://github.com/YOU/spendly.git
git push -u origin main
```

1. **vercel.com** → New Project → import from GitHub
2. Add Environment Variables (all 3 from above)
3. Deploy → you get `https://spendly-xxx.vercel.app`
4. Add that URL to **Clerk → Domains**

---

## 📋 Keys Quick Reference

| Variable | Site | Path |
|----------|------|------|
| `VITE_CLERK_PUBLISHABLE_KEY` | clerk.com | Your App → API Keys → Publishable Key |
| `VITE_SUPABASE_URL` | supabase.com | Project → Settings → API → Project URL |
| `VITE_SUPABASE_ANON_KEY` | supabase.com | Project → Settings → API → anon/public |

---

## 🆓 Free Tier Summary

| Service | Limit | Enough? |
|---------|-------|---------|
| Vercel | 100GB bandwidth/month | Yes, forever |
| Clerk | 10,000 users/month | Yes, forever |
| Supabase | Unlimited rows, 500MB files | Yes, forever |

---

## 📱 Mobile

- Desktop: sidebar navigation
- Phone: top bar + bottom tab bar (like a native app)
- Tip: In Chrome/Safari, tap **"Add to Home Screen"** for app-like experience on your phone

---

## 🛟 Troubleshooting

| Error | Fix |
|-------|-----|
| Missing VITE_CLERK key | File must be named `.env.local` not `.env` |
| Login redirects loop | Add your domain in Clerk → Domains |
| Expenses not saving | Check Supabase URL/key in `.env.local` |
| Table doesn't exist | Run the CREATE TABLE SQL in Supabase SQL Editor |
| PDF won't download | Allow downloads in your browser |
