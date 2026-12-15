# 🍃 Spring Boot Quest

A gamified Java → Spring Boot learning roadmap with progress tracking.
Built with React + Vite. Local-first: progress is saved instantly in your
browser (localStorage), and — once you sign in with Google — synced live
across laptop and phone via Firebase (same project as MERN Quest, separate
storage fields, so the two trackers never mix). Export/import JSON backups
are in Stats.

## What's inside

- **10 phases, 59 topics, 373 sub-topics, in proper learning sequence:**
  Setup only → Core Java from basics (variables, loops, arrays, strings, OOP,
  collections, streams) → Maven + first Spring Boot project → Spring core
  concepts (IoC/DI, beans) → HTTP/REST APIs → SQL/JDBC/Spring Data JPA →
  Security + JWT → Testing/Production → Portfolio projects & interviews →
  Advanced (Redis, Kafka, Microservices, Spring AI).
  SQL, Maven and HTTP deliberately sit in the phases where you first need them.
- Every topic: descriptive overview, why it matters, where it is used in real
  projects, prerequisite, ordered sub-topic checklist, detailed concept
  explanations, copyable code, common mistakes, practice task, practice
  problems with revealable solutions, a quiz, interview Q&A, resources,
  completion criteria, and your own notes
- **Gamification:** XP, 5 levels (Beginner → Spring Master), 13 badges,
  phase boss fights that unlock the next phase, study streak, activity heatmap
- **Extras:** search, bookmarks, "revise later", 5 portfolio projects with
  build steps, common error fixes, cheat sheets, 13-week plan
- Fully responsive — works on mobile (v4 fixes a header overflow that
  stretched the page sideways on phone-width screens; verified build)
- **Cloud sync (optional):** Google sign-in + Firestore, local-first with
  debounced writes and live updates; without Firebase config it runs
  exactly as a local-only tracker

> Note: you do **not** need to learn old XML-based Spring first. Phase 2
> teaches Spring's core concepts (IoC, DI, beans) inside Spring Boot.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Requires Node.js 18+.

## Deploy on Vercel

This project is already live: GitHub repo `jaimin8/SpringBootRoadMap-Site`,
deployed on Vercel at `springbootroadmap.jaiminsoni.in`. Pushing to `main`
redeploys automatically. (Fresh setup: import the repo on
[vercel.com](https://vercel.com) → Framework preset **Vite**, build command
`npm run build`, output directory `dist`.)

`vercel.json` already handles SPA routing.

## Domain

Live at `springbootroadmap.jaiminsoni.in` (Vercel domain + BigRock CNAME
already set up). Keep `jaiminsoni.in` itself for your portfolio.

## Cloud sync setup (Firebase — same project as MERN Quest)

Sync reuses the existing Firebase project (`quest-sync`) and the same Google
account as MERN Quest. Spring progress lives in your Firestore document
under separate fields (`springProgress` / `springUpdatedAt`) with merge
writes, so it can never overwrite MERN Quest's `progress` field. The
existing owner-only Firestore rule on `users/{uid}` already covers it —
**no rule changes needed**.

To switch it on (one time):

1. **Vercel env vars:** in the Spring Boot Quest Vercel project →
   **Settings → Environment Variables**, add the same 6 values already used
   in the MERN Quest project: `VITE_FIREBASE_API_KEY`,
   `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`,
   `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`,
   `VITE_FIREBASE_APP_ID` (see `.env.example`). Apply to Production.
2. **Authorised domain:** Firebase Console → project `quest-sync` →
   **Authentication → Settings → Authorised domains** → add
   `springbootroadmap.jaiminsoni.in` (Google sign-in is blocked on
   domains not listed here).
3. **Push** this code to `jaimin8/SpringBootRoadMap-Site` — Vercel
   auto-deploys. (Env vars only take effect on a new deployment, so add
   them before/with this push; if you add them after, redeploy once.)
4. **Sign in first on the laptop** (where your existing progress is) with
   the same Google account as MERN Quest — your local progress uploads,
   nothing is wiped. Then open the site on your phone, sign in with the
   same account, and check the **☁️ Synced ✓** badge and that progress
   matches. Tick a sub-topic on one device; it should appear on the other
   within a few seconds.

How it behaves: localStorage is written instantly (works offline, badge
shows 📴), Firestore writes are debounced ~1.5s, other devices update live,
and when both sides changed, the later update wins. Signing out keeps the
local copy on that device.

For local dev, copy `.env.example` to `.env` with the real values
(`.env` is git-ignored — never commit it).

## Your progress data

- Cached in the browser's localStorage under `spring-boot-quest-v1`
  (unchanged — existing progress carries over and uploads on first sign-in).
- Signed in: synced to Firestore as described above.
- **Stats → Export** downloads a JSON backup; **Import** restores it
  anywhere. Export before a reset — a signed-in reset syncs everywhere.

## Customize

Content is split for clarity:
- `src/curriculum.js` — the final phase sequence and topic order
- `src/data.js` — main topic library, projects, errors, cheat sheets, schedule, badges
- `src/extra-topics.js` — Java basics and split topics
- `src/details.js` — descriptive overview + real-world usage per topic

Add a topic to a library file, reference its id in `curriculum.js`, and it
appears automatically (XP totals, search, progress all recompute).
