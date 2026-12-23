# Wedding Venue Booking Website: "Golden Hour" Starter

A finished booking website for a wedding venue that shows couples around before anything is agreed, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Thornbury Orchard**, a fictional orchard and wedding barn in Rhinebeck, New York (America/New_York, USD, en-US).

A website where the visitor moves the sun. The first screen is one view of the place, taken from the same spot at noon, an hour before sunset, at dusk and at night. A dial along the bottom follows the sun's real path over that address: slide it and the light changes, the lamps come on, and one line says what is happening at that hour. The rest of the page runs through the same day, from a chalk white noon to a dark blue night. What is booked is a tour or a call, never a wedding date, and the page says so.

- **First screen**: four photographs from one spot under one dial. The headline stands in the sky, behind the trees and the barn. Works with a mouse, a finger or the arrow keys, and on a phone the page still scrolls.
- **Real sun**: the curve, the time of sunset and the six months further down are calculated from the venue's latitude and longitude. Nobody types a sunset.
- **Tours**: big names, length, price and Book, with a plain sentence that a tour holds no wedding date. The Golden Hour Tour shows today's sunset.
- **The place**: the orchard, the long room and the barn, each with a table drawn to the same scale and one mark for every chair.
- **The questions couples have**: who brings what, what happens if it rains, what a month does to the light, and what a wedding costs.
- **Online booking**: One booking is one tour, call or planning visit for one couple and whoever they bring. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: tours, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Chalk, harvest gold, dusk blue and night blue as flat grounds, in the order of a day, with one rust colour for buttons. Libre Caslon Display very large, Libre Caslon Text for reading. Photographs of one believable property, always in the light of the hour the page has reached.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The website books visits. It never holds, sells or prices a wedding date, and it says so beside the tours, in the questions and in the booking window.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| The Orchard Tour | 60 min | 15 min | free |
| Golden Hour Tour | 60 min | 15 min | free |
| Tour with Your Parents | 75 min | 15 min | free |
| Video Walk-Through | 30 min | 15 min | free |
| Planning Visit | 90 min | 15 min | free |

Hours: Wednesday 12:00–20:00 · Thursday 12:00–20:00 · Friday 10:00–16:00 · Saturday 09:00–13:00 · Sunday 11:00–18:00. Times every 30 minutes, 24 hours' notice, up to 90 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5432
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
