import "server-only";

import { countDistinct, desc, eq, gte, sql } from "drizzle-orm";

import { db } from "./client";
import { visits } from "@/db/schema";
import type { Post } from "../posts";

/**
 * Database access layer — SERVER ONLY.
 * All raw queries live here; domain logic (lib/posts.ts) and route
 * handlers call these instead of touching the DB directly.
 *
 * Two kinds of functions live here:
 * - Post functions are content reads, cached with "use cache" so pages
 *   can prerender.
 * - Visit functions are WRITE paths — they must NEVER be cached
 *   ("use cache" runs once per build, which would count one visit ever).
 *
 * TODO: swap the post stubs below for real queries once posts live in
 * the DB (or keep reading markdown — see lib/posts.ts).
 */

const STUB_POSTS: Post[] = [
  {
    slug: "hello-world",
    title: "Hello, world",
    excerpt: "The first post on this blog.",
    content: "This is a placeholder post rendered from lib/posts.ts.",
    publishedAt: "2025-12-02",
  },
];

// ---------- Posts (reads, cached) ----------

export async function getPublishedPosts(): Promise<Post[]> {
  "use cache";
  return STUB_POSTS;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  return STUB_POSTS.find((p) => p.slug === slug) ?? null;
}

// ---------- Visits (writes + stats, never cached) ----------

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Records a visit. Idempotent per visitor/path/day thanks to the unique
 * index + ON CONFLICT DO NOTHING — repeat views add no rows.
 */
export async function recordVisit(visitorId: string, path: string): Promise<void> {
  await db
    .insert(visits)
    .values({ visitorId, path, day: today() })
    .onConflictDoNothing();
}

export type VisitStats = {
  uniqueTotal: number;
  perDay: { day: string; unique: number }[];
  topPosts: { path: string; unique: number }[];
};

export async function getVisitStats(days = 30): Promise<VisitStats> {
  const since = new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);

  const perDay = await db
    .select({ day: visits.day, unique: countDistinct(visits.visitorId) })
    .from(visits)
    .where(gte(visits.day, since))
    .groupBy(visits.day)
    .orderBy(desc(visits.day));

  const topPosts = await db
    .select({ path: visits.path, unique: countDistinct(visits.visitorId) })
    .from(visits)
    .groupBy(visits.path)
    .orderBy(desc(countDistinct(visits.visitorId)))
    .limit(10);

  const [total] = await db
    .select({ unique: sql<number>`count(distinct ${visits.visitorId})` })
    .from(visits);

  return {
    uniqueTotal: Number(total?.unique ?? 0),
    perDay,
    topPosts,
  };
}
