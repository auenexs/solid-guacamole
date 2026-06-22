# 🌿 Verdant

A calm, nature-themed app for tracking your indoor plants. Give each plant a
name, log its survival essentials (water, sunlight, shade, plant food, pet
safety, indoor/outdoor and more), store photos, and watch its health and
growth over time. Everything syncs to your own private cloud account so it's
available on every device.

Verdant is a mobile-friendly **Progressive Web App** — open it in any browser
on your phone or computer, and install it to your home screen.

---

## ✨ Features

- **Name every plant** and browse them in a photo grid.
- **Log the survival basics** for each plant:
  - 💧 Water — schedule (every N days) + last-watered date, with a friendly
    "water in 3 days / overdue" status.
  - ☀️ Sunlight — full sun, bright indirect, medium or low light.
  - 🌑 Shade — a shade-tolerant flag.
  - 🌱 Plant food — fertilizer type, feeding schedule and last-fed date.
  - 🐾 Pet safety — toxic-to-cats / toxic-to-dogs flags with notes and clear
    badges.
  - 🏠 Indoor / outdoor, plus room, humidity, temperature range, soil, pot
    size, drainage and free-text notes.
- **Care presets by species** — pick from a library of common houseplants and
  the care fields auto-fill (every value stays editable).
- **Photos & growth timeline** — upload from your camera or library, pick a
  main photo, and build a dated gallery.
- **Health & activity tracking** — set a health status and keep a dated log
  (watered, fertilized, repotted, health checks, notes).
- **Search & filter** — by name/species, pet-safe, indoor/outdoor, or "needs
  water".
- **Light & dark** ("forest night") themes.

---

## 🧱 Tech stack

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org/) +
  [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com) for the botanical theme
- [Supabase](https://supabase.com) for auth, the Postgres database, and photo
  storage
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) for installability
- [lucide-react](https://lucide.dev) icons

---

## 🚀 Getting started

### 1. Prerequisites

- [Node.js](https://nodejs.org) 18+ and npm
- A free [Supabase](https://supabase.com) account

### 2. Install

```bash
npm install
```

### 3. Set up Supabase (cloud sync, accounts & photos)

1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of
   [`supabase/schema.sql`](supabase/schema.sql), and click **Run**. This creates
   the tables, the row-level-security rules that keep each user's data private,
   and the `plant-photos` storage bucket.
3. Go to **Project Settings → API** and copy your **Project URL** and the
   **anon public** key.
4. Create a file named `.env` in the project root (you can copy `.env.example`):

   ```bash
   VITE_SUPABASE_URL=https://your-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

> Until these are set, the app shows a friendly setup screen instead of the
> plant tracker.

> **Email confirmation:** by default Supabase emails a confirmation link on
> sign-up. For quick local testing you can turn this off under
> **Authentication → Providers → Email → "Confirm email"**.

### 4. Run it

```bash
npm run dev
```

Open the printed URL (usually http://localhost:5173).

### 5. Build for production

```bash
npm run build     # type-checks and bundles into dist/
npm run preview   # preview the production build locally
```

---

## ☁️ Deploying

Verdant is a static front-end, so it deploys to any static host
(Vercel, Netlify, Cloudflare Pages, GitHub Pages, …):

1. Build command: `npm run build`, output directory: `dist`.
2. Add the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment
   variables in your host's dashboard.

Supabase (database, auth and storage) is already hosted for you.

---

## 🗂️ Project structure

```
src/
  auth/           Authentication context (Supabase Auth)
  theme/          Light/dark theme context
  lib/            Supabase client, shared types, constants, formatting
  data/           Data access: plants, photos, activity, species presets
  components/     Reusable UI (cards, buttons, fields, dialogs, layout)
  pages/          Login, My Plants, Plant form, Plant detail, Settings
supabase/
  schema.sql      Database tables, RLS policies, and storage bucket
```

---

## 🔒 Data & privacy

Your data lives in **your own** Supabase project. Row Level Security ensures
each signed-in user can only read and write their own plants, photos and logs.
The `VITE_*` keys are browser-safe public keys — RLS, not secrecy, is what
protects the data.

## 🐾 A note on pet safety

The built-in species toxicity flags follow general ASPCA guidance and are a
helpful starting point only. Always confirm for your specific plant and pets,
and contact a vet if you suspect your pet has eaten something harmful.

---

## 🌻 Possible next steps

These were intentionally left out of this first version and would make natural
follow-ups:

- Watering/feeding push reminders & notifications
- A richer written journal feed
- Sharing a plant collection with others
- AI plant identification from a photo
- Offline write support with background sync
