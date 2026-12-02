import "server-only";

import type { Post } from "../posts";

/**
 * Database access layer — SERVER ONLY.
 * All raw queries live here; domain logic (lib/posts.ts) calls these
 * instead of touching the DB directly.
 *
 * TODO: swap the stubs below for real queries, e.g. Prisma:
 *   import { db } from "./client";
 *   return db.post.findMany({ where: { published: true } });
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

export async function getPublishedPosts(): Promise<Post[]> {
  "use cache";
  return STUB_POSTS;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  return STUB_POSTS.find((p) => p.slug === slug) ?? null;
}
