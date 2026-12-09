import Link from "next/link";

import type { Post } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

/**
 * Shared UI component — reusable across any route.
 * No 'use client' directive: it's a Server Component by default and can
 * still be imported into Client Components if needed (it has no
 * server-only dependencies).
 */
export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block rounded-lg border border-line p-4 transition-colors hover:border-faint"
    >
      <h2 className="text-lg font-semibold">{post.title}</h2>
      <p className="mt-1 text-sm text-muted">{post.excerpt}</p>
      <time className="mt-2 block text-xs text-subtle">{formatDate(post.publishedAt)}</time>
    </Link>
  );
}
