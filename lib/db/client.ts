import "server-only";

/**
 * Database connection singleton — SERVER ONLY.
 *
 * The 'server-only' import makes the build fail if any Client Component
 * ('use client') ever imports this file, so DB credentials can never
 * reach the browser.
 *
 * TODO: replace with a real client once an ORM is chosen, e.g.:
 *   import { PrismaClient } from "@prisma/client";
 *   export const db = new PrismaClient();
 * (or Drizzle: import { drizzle } from "drizzle-orm/node-postgres";)
 */
export const db = null;
