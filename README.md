# 🍃 Spring Boot Quest

A gamified Java → Spring Boot learning roadmap with progress tracking.
Built with React + Vite. No backend — progress is saved in your browser
(localStorage) with export/import so you never lose it.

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
- Fully responsive — works on mobile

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

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`,
   output directory `dist`. Deploy.
4. Every push to `main` redeploys automatically.

`vercel.json` already handles SPA routing.

## Use your domain (jaiminsoni.in)

Keep `jaiminsoni.in` itself for your portfolio. Put this project on a
**subdomain**, e.g. `spring.jaiminsoni.in`:

1. In Vercel: Project → **Settings → Domains** → add `spring.jaiminsoni.in`.
2. Vercel shows a DNS record (usually a CNAME). Add exactly that record in
   BigRock → your domain → DNS management:
   - Type: `CNAME`, Host: `spring`, Value: the target Vercel shows.
3. Wait for DNS to verify (minutes to a few hours). HTTPS is automatic.

## Your progress data

- Stored in the browser's localStorage under `spring-boot-quest-v1`.
- Different browser/device = different progress. Use **Stats → Export**
  to download a JSON backup and **Import** to restore it anywhere.
- Clearing browser site data deletes progress — export first!

## Customize

Content is split for clarity:
- `src/curriculum.js` — the final phase sequence and topic order
- `src/data.js` — main topic library, projects, errors, cheat sheets, schedule, badges
- `src/extra-topics.js` — Java basics and split topics
- `src/details.js` — descriptive overview + real-world usage per topic

Add a topic to a library file, reference its id in `curriculum.js`, and it
appears automatically (XP totals, search, progress all recompute).
