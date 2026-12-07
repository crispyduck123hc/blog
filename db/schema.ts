import { date, index, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

/**
 * Visit tracking — one row per unique visitor per path per day.
 * The unique index does the dedup: inserts with ON CONFLICT DO NOTHING
 * silently ignore repeat visits.
 */
export const visits = pgTable(
  "visits",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    visitorId: text("visitor_id").notNull(),
    path: text("path").notNull(),
    day: date("day").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("visits_visitor_path_day_unique").on(t.visitorId, t.path, t.day),
    index("visits_day_idx").on(t.day),
    index("visits_path_idx").on(t.path),
  ],
);
