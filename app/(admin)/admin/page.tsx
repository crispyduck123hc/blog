import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { getVisitStats } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Admin — Visit stats",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold">Visit stats</h1>
      <p className="mt-2 text-sm text-subtle">
        Last 30 days · live from the database on every load
      </p>

      {/*
        The stats read is uncached DB data — with cacheComponents it must
        sit inside <Suspense>, so the shell renders instantly and the
        numbers stream in per request.
      */}
      <Suspense fallback={<p className="mt-12 text-muted">Loading…</p>}>
        <Stats />
      </Suspense>
    </main>
  );
}

async function Stats() {
  const stats = await getVisitStats(30);

  const maxPerDay = Math.max(1, ...stats.perDay.map((d) => d.unique));
  const maxTop = Math.max(1, ...stats.topPosts.map((p) => p.unique));

  return (
    <div className="mt-8 flex flex-col gap-12">
      <section>
        <h2 className="text-sm uppercase tracking-[0.3em] text-subtle">Unique visitors</h2>
        <p className="mt-4 text-5xl font-semibold">{stats.uniqueTotal}</p>
        <p className="mt-1 text-sm text-subtle">all-time distinct visitor IDs</p>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-[0.3em] text-subtle">Unique per day</h2>
        {stats.perDay.length === 0 ? (
          <p className="mt-4 text-muted">No visits recorded yet.</p>
        ) : (
          <ul className="mt-4 flex flex-col gap-2">
            {stats.perDay.map((d) => (
              <li key={d.day} className="flex items-center gap-4">
                <span className="w-28 shrink-0 text-sm text-muted">{d.day}</span>
                <span
                  className="h-4 rounded-sm bg-foreground/20"
                  style={{ width: `${(d.unique / maxPerDay) * 100}%`, minWidth: "4px" }}
                />
                <span className="text-sm font-medium">{d.unique}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-[0.3em] text-subtle">Top posts</h2>
        {stats.topPosts.length === 0 ? (
          <p className="mt-4 text-muted">No visits recorded yet.</p>
        ) : (
          <ul className="mt-4 flex flex-col gap-3">
            {stats.topPosts.map((p) => (
              <li key={p.path} className="flex items-center gap-4">
                <Link
                  href={p.path}
                  className="w-52 shrink-0 truncate text-sm text-muted hover:text-foreground"
                >
                  {p.path}
                </Link>
                <span
                  className="h-4 rounded-sm bg-foreground/20"
                  style={{ width: `${(p.unique / maxTop) * 100}%`, minWidth: "4px" }}
                />
                <span className="text-sm font-medium">{p.unique}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
