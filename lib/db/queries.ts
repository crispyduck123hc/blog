import "server-only";

import { countDistinct, desc, gte } from "drizzle-orm";

import { db } from "./client";
import { visits } from "@/db/schema";

/**
 * Database access layer — SERVER ONLY.
 * All raw queries live here; route handlers and server components call
 * these instead of touching the DB directly.
 *
 * Important: visit functions are WRITE paths — they must NEVER be cached
 * ("use cache" runs once per build, which would count one visit ever).
 * Content reads live in lib/posts.ts (markdown files, cached there).
 */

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

/**
 * Aggregated read — cached (default profile, ~15m revalidate) so the
 * admin page can prerender. Stats freshness is therefore up to the
 * cache window behind; visits themselves are recorded uncached and
 * immediately.
 */
export async function getVisitStats(days = 30): Promise<VisitStats> {
  "use cache";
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
    .select({ unique: countDistinct(visits.visitorId) })
    .from(visits);

  return {
    uniqueTotal: Number(total?.unique ?? 0),
    perDay: perDay.map((d) => ({ ...d, unique: Number(d.unique) })),
    topPosts: topPosts.map((p) => ({ ...p, unique: Number(p.unique) })),
  };
}
