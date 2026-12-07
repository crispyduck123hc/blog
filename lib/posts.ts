/**
 * Domain logic for posts.
 *
 * This layer is framework-agnostic: it knows what a "post" is and how to
 * fetch one, but not how it's rendered (components) or exposed over HTTP
 * (route handlers / server actions). Callers only see these functions.
 *
 * TODO: v1 reads stub data; swap the implementation for markdown files,
 * a CMS, or the DB layer in lib/db/ without changing any callers.
 */

import { getPostBySlug as dbGetPostBySlug, getPublishedPosts as dbGetPublishedPosts } from "./db/queries";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
};

export async function getPosts(): Promise<Post[]> {
  return dbGetPublishedPosts();
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return dbGetPostBySlug(slug);
}
