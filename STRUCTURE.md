# Project structure

This file documents the implemented layout and the reasoning behind each folder. `app/` is kept **purely for routing and route-specific UI**; all shared code lives outside it (one of the three strategies the Next.js docs suggest, and the easiest to grow into).

## Implemented structure

```
blog/
├── app/                          ← routing + route-specific UI only
│   ├── layout.tsx                ← root layout (<html>, <body>) — wraps every route
│   ├── page.tsx                  ← /  (home)
│   ├── globals.css               ← global CSS (Tailwind)
│   ├── favicon.ico
│   └── blog/
│       ├── page.tsx              ← /blog (post list; server component)
│       └── [slug]/
│           └── page.tsx          ← /blog/my-post (dynamic segment; PPR + Suspense)
│
├── components/                   ← shared UI, reusable across any route
│   └── PostCard.tsx              ← one card linking to /blog/<slug>
│
├── content/
│   └── posts/                    ← ✍️ CREATE POSTS HERE (markdown + frontmatter)
│       ├── hello-world.md        ← published post → /blog/hello-world
│       └── draft-example.md      ← draft: true → hidden in production
│
├── lib/                          ← multipurpose logic (framework-agnostic)
│   ├── posts.ts                  ← reads content/posts/ (gray-matter + marked)
│   ├── utils.ts                  ← pure helpers, safe on server AND client
│   └── db/                       ← database layer, 'server-only'
│       ├── client.ts             ← db connection singleton (Prisma/Drizzle later)
│       └── queries.ts            ← raw queries; "use cache"; called by lib/posts.ts
│
├── db/
│   └── schema.prisma             ← ORM schema placeholder (migrations/ lives here too)
│
├── public/                       ← static assets served from the site root
├── next.config.ts                ← framework config (cacheComponents, Tailwind/Turbopack)
├── STRUCTURE.md                  ← this file
└── package.json                  ← scripts + dependencies
```

## How to write a post

1. Create `content/posts/<your-slug>.md` — the filename becomes the URL (`/blog/<your-slug>`)
2. Start the file with frontmatter:

   ```markdown
   ---
   title: "My post title"
   excerpt: "One-line summary for cards and SEO."
   date: 2026-12-07
   draft: false
   ---
   ```

3. Write the body in regular markdown (headings, lists, code, links, blockquotes — styled by `.post-body` rules in `globals.css`)
4. `draft: true` shows the post in `pnpm dev` but excludes it from production; flip to `false` and push to publish

## Layer flow (why the arrows only go one way)

```
app/blog/page.tsx  ──calls──▶  lib/posts.ts  ──calls──▶  lib/db/queries.ts ──▶ lib/db/client.ts
(route, thin)                (domain logic)             (raw SQL/ORM)          (connection)
```

- **Route files stay thin**: parse nothing, know no SQL — they render and call one function.
- **`lib/posts.ts` is swappable**: today it reads stub data; tomorrow it reads markdown files or a CMS and *no caller changes*.
- **`lib/db/` never leaks**: both files start with `import 'server-only'`, so importing them from a Client Component (`'use client'`) fails the build — DB credentials can't reach the browser.
- **`lib/utils.ts` is the exception**: pure functions with no side effects, safe to import anywhere (e.g. `components/PostCard.tsx` uses `formatDate`).

## Rules of the app/ directory

- A folder under `app/` is a **URL only if** it contains `page.tsx` (public page) or `route.tsx` (API endpoint).
- `[slug]` is a **dynamic segment** — matches any value; the actual value arrives as `await params`.
- `(name)` route groups organize files **without** adding to the URL; `_folder` private folders opt out of routing entirely.
- UI that only one route uses can be colocated next to that route's `page.tsx`; once two routes need it, promote it to `components/`.

## Next 16 specifics in play

- `params` is a **Promise** (`await params`), and with `cacheComponents: true` it must be awaited **inside `<Suspense>`** — that's why `app/blog/[slug]/page.tsx` passes the `params` promise into a child component wrapped in Suspense. The route builds as a partial prerender (static shell + streamed content).
- Data functions are cached with the `"use cache"` directive (in `lib/db/queries.ts`), which is what lets the pages prerender at all.
- `server-only` is built into Next 16 — no package install needed.

## Growing the structure

| When you need... | Add... |
|---|---|
| An HTTP API | `app/api/posts/route.tsx` (thin: validate → call `lib/` → respond) |
| Form mutations | Server Actions (`"use server"`) that also call `lib/` |
| A real database | `pnpm add -D prisma`, implement `lib/db/client.ts` + `queries.ts` |
| Many routes | Route groups: `app/(marketing)/...`, `app/(admin)/...` |
| A `src/` folder | Move `app/`, `components/`, `lib/` under `src/` — nothing else changes (tsconfig alias already maps `@/*`) |
