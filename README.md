# Elaichi (Cardamom) — Field-to-Market Website

Elaichi is a beautifully crafted, full-stack website dedicated to cardamom cultivation, trade grades, harvesting rhythms, and pricing transparency in the Western Ghats cardamom belt.

Built with **React, Vite, Express (Node.js), and Recharts**, this platform is fully responsive and integrates a real-time community submission feed for farming tips and auction price reports.

---

## 🌲 Design & Visual Philosophy

- **Vibe:** "Grown in mist, graded by hand, traded on trust."
- **Typography:** Display serif **Fraunces** (rustic, organic character) + body sans **Inter** + monospace **JetBrains Mono** for ledger tables and pricing stats.
- **Palette:**
  - Deep plantation green `#1B3A2B` (primary dark/background)
  - Cardamom-leaf green `#5B8C5A` (secondary)
  - Cured-pod gold/tan `#C9A86A` (accent, data highlights)
  - Parchment cream `#F2EDE1` (light background / cards)
  - Rust-clay `#A8512E` (single bold accent — CTAs, highlights)
  - Ink `#1A1A16` (text on light backgrounds)

---

## ✨ Core Features & Pages

1. **Home (`/`)** — Interactive altitude strip highlighting the optimal 600m–1500m growing band, custom responsive SVG hillside cross-section showing shade canopy, and rapid-glance farming stats.
2. **Cultivation (`/cultivation`)** — Year 1 to Year 4+ stepped yield potential area chart, shade limits, and soil requirements.
3. **Harvesting (`/harvest`)** — Seasonality bar chart illustrating monthly picking intensity and a step-by-step guide of the post-harvest curing process.
4. **Grades & Varieties (`/varieties`)** — Hand-graded trade comparison strip showcasing physically-scaled green cardamom pods from standard *8mm Bold* down to *Mixed / Light*, alongside botanical cultivar specs.
5. **Market Pricing (`/market`)** — Fully interactive price trend line chart (filterable by grade and region), monospace-styled auction terminology ledger table, and the live community sales feed.
6. **Health & Traditional Uses (`/health`)** — Digestive catalysts, volatile essential oils, respiratory dilating effects, and general traditional medical disclaimers.
7. **Contribute (`/contribute`)** — Two community forms allowing growers to report recent pricing or submit localized agricultural advice.
8. **Contact (`/contact`)** — Contact form with client-side state feedback.
9. **Moderation Portal (`/admin`)** — Password-gated admin control room (password: `cardamom2026`) allowing moderators to approve, reject, or delete community submissions.

---

## 🛠️ Tech Stack & Architecture

In the sandbox environment, Elaichi runs as a **Full-Stack Express + Vite** application:
- **Frontend:** React + Vite, styled using Tailwind CSS (v4 theme variables in `index.css`).
- **Backend:** Express API server (`server.ts`) managing persistent database entries inside `/data/db.json` which supports instant interactive testing in the live preview.
- **Charts:** Custom Recharts structures with accessible description fallbacks.

### Production Production Migration (Next.js & Supabase)
To run this project as a Next.js App Router app on Vercel connecting to Supabase:
1. Create a **Supabase** database and execute the following SQL schema to create the tables:

```sql
create table farming_tips (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  contributor_name text,
  region text not null,
  title text not null,
  body text not null,
  category text not null check (category in ('cultivation','harvest','pest-management','other')),
  approved boolean default false
);

create table market_prices (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  region text not null,
  grade text not null,
  price_per_kg numeric not null,
  reported_date date not null,
  notes text,
  approved boolean default false
);
```

2. Add Row Level Security (RLS) rules:
   - Allow public `SELECT` operations only where `approved = true`.
   - Allow public `INSERT` operations on both tables.
   - Restrict updates and deletions strictly to authenticated admin users.

3. Configure your production environment variables (`.env.local`):
```env
NEXT_PUBLIC_SUPABASE_URL="https://your-supabase-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
ADMIN_PASSWORD="your-admin-password"
```

4. Deploy directly to Vercel by connecting your GitHub repository and registering the environment secrets.

---

## 🚀 Local Development (Vite + Express)

1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Start Development Server:**
   ```bash
   npm run dev
   ```
   *The Express server boots on `http://localhost:3000` proxies client requests, and handles the hot-module Vite compilation.*
3. **Build and Start Production Server:**
   ```bash
   npm run build
   npm run start
   ```
