import "server-only";

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/db/schema";

/**
 * Database connection singleton — SERVER ONLY.
 *
 * The 'server-only' import makes the build fail if any Client Component
 * ('use client') ever imports this file, so DB credentials can never
 * reach the browser.
 *
 * Notes:
 * - We use the standard `postgres` (postgres.js) driver, NOT Neon's
 *   serverless driver — route handlers run on the Node.js runtime,
 *   where plain TCP connections work fine.
 * - `prepare: false` is required because the pooled connection string
 *   (DATABASE_URL on Vercel/Neon) goes through PgBouncer in transaction
 *   mode, which doesn't support prepared statements.
 * - `max: 5` caps concurrent connections so serverless instances don't
 *   exhaust the connection limit.
 */
const client = postgres(process.env.DATABASE_URL!, { prepare: false, max: 5 });

export const db = drizzle(client, { schema });
