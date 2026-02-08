# Interview AI Playground

> **This is not a real project.** It's a sandbox used as a starting point for a technical interview. The code here is intentionally minimal — just enough to get you productive quickly.

## What's inside

A pnpm monorepo with three packages:

| Package | What it does | Port |
|---------|-------------|------|
| `packages/db` | SQLite database (better-sqlite3 + Drizzle ORM) | — |
| `packages/api` | Hono REST API | `3001` |
| `packages/web` | Next.js 15 + Tailwind CSS v4 frontend | `3000` |

The app currently has a single endpoint (`GET /api/sessions`) that reads sessions from SQLite and dumps the JSON in the browser.

## Getting started

```bash
pnpm install
pnpm seed       # populate the database with mock data
pnpm dev        # starts both API and frontend in parallel
```

Open [http://localhost:3000](http://localhost:3000) to see it running.

---

## Interview instructions

### Before the interview

- [ ] Make sure the project is up and running (`pnpm dev` works, you see data at `localhost:3000`)
- [ ] Have all the AI tools in place that you may need to build stuff during the interview (Copilot, Cursor, Claude, ChatGPT, whatever you like)
- [ ] Get comfortable with the codebase — it's small, read through it

### During the interview

#### Part 1 — Requirements discussion

We'll walk through the feature(s) to build together. Ask questions, clarify scope, and **commit to a timeline** — it's up to you to define how long you need to spend on each part. Time management is part of the exercise.

#### Part 2 — Build it

Free for all. Use any library, AI tool, black magic incantation, or dark ritual you want. The goal is to ship something that works. How you get there is entirely your call.

#### Part 3 — Show & tell

Present what you built. We'll discuss your choices: architecture decisions, trade-offs, what you'd do differently with more time, and anything you found interesting along the way.
