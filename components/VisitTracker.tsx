"use client";

import { useEffect, useRef } from "react";

/**
 * Fires a single POST /api/track beacon when the component mounts
 * (i.e. once per actual page view — immune to caching/prefetching,
 * since prefetch never runs client JS of the target page).
 *
 * The ref guard also protects against double-firing under React
 * StrictMode (which double-invokes effects in development).
 *
 * Renders nothing.
 */
export function VisitTracker({ path }: { path: string }) {
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;

    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path }),
      // beacon-style: don't let this block anything
      keepalive: true,
    }).catch(() => {
      // never surface tracking failures to the user
    });
  }, [path]);

  return null;
}
