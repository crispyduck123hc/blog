import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { recordVisit } from "@/lib/db/queries";

/**
 * POST /api/track — records a unique visit.
 *
 * Called by <VisitTracker /> (client) once per page view. Identifies the
 * visitor with an anonymous httpOnly cookie UUID, issued on first visit.
 * The actual insert dedups at the DB level (visitor + path + day).
 */

const COOKIE_NAME = "visitor_id";
const ONE_YEAR = 60 * 60 * 24 * 365;

export async function POST(req: NextRequest) {
  let path: unknown;
  try {
    ({ path } = await req.json());
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  // Only accept post-page paths to prevent the endpoint from being a
  // generic visit-farm; adjust if you want to track other routes.
  if (typeof path !== "string" || !/^\/blog\/[a-z0-9-]{1,200}$/.test(path)) {
    return NextResponse.json({ error: "invalid path" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const isNewVisitor = !cookieStore.get(COOKIE_NAME)?.value;
  let visitorId = cookieStore.get(COOKIE_NAME)?.value;

  if (!visitorId) {
    visitorId = crypto.randomUUID();
  }

  try {
    await recordVisit(visitorId, path);
  } catch {
    // Tracking must never break the blog — swallow DB errors.
    return NextResponse.json({ ok: false }, { status: 204 });
  }

  const res = NextResponse.json({ ok: true });
  if (isNewVisitor) {
    res.cookies.set(COOKIE_NAME, visitorId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: ONE_YEAR,
    });
  }
  return res;
}
