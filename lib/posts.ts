import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import matter from "gray-matter";
import { marked } from "marked";

/**
 * Domain logic for posts — reads markdown files from content/posts/.
 *
 * Authoring model: to create a post, add content/posts/<slug>.md with
 * frontmatter (title, excerpt, date, draft). The filename (without .md)
 * becomes the URL slug, e.g. content/posts/hello-world.md → /blog/hello-world.
 *
 * This layer is framework-agnostic: it knows what a "post" is and how to
 * fetch one, but not how it's rendered (components) or exposed over HTTP
 * (route handlers / server actions). Callers only see these functions.
 *
 * Swapping this for a database later means rewriting only this file.
 */

const POSTS_DIR = join(process.cwd(), "content", "posts");

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** Rendered HTML (from the markdown body) — render with dangerouslySetInnerHTML */
  content: string;
  publishedAt: string; // YYYY-MM-DD
};

type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  draft: boolean;
};

/**
 * gray-matter (via YAML) parses unquoted dates like `date: 2026-12-10`
 * into JS `Date` objects, not strings — so both forms must be handled.
 * Missing/invalid dates fall back to the epoch rather than crashing.
 */
function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
  }
  return "1970-01-01";
}

function readAllPosts(): PostMeta[] {
  const files = readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = readFileSync(join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      title: typeof data.title === "string" ? data.title : slug,
      excerpt:
        typeof data.excerpt === "string"
          ? data.excerpt
          : content.trim().split("\n")[0]?.replace(/[#*`>\-]/g, "").slice(0, 160) || "",
      publishedAt: normalizeDate(data.date),
      draft: data.draft === true,
    };
  });
}

function readPostHtml(slug: string): string {
  const raw = readFileSync(join(POSTS_DIR, `${slug}.md`), "utf8"); // slug validated by caller
  const { content } = matter(raw);
  return marked.parse(content, { async: false });
}

function isDraftFilterActive(): boolean {
  // Drafts are visible during development, hidden in production.
  return process.env.NODE_ENV === "production";
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  return readAllPosts()
    .filter((p) => !(isDraftFilterActive() && p.draft))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(({ slug, title, excerpt, publishedAt }) => ({ slug, title, excerpt, publishedAt, content: "" }));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  // Guard against path traversal and malformed slugs: filenames are
  // kebab-case slugs, so anything else is by definition not a post.
  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(slug)) {
    return null;
  }
  const meta = readAllPosts().find((p) => p.slug === slug);
  if (!meta || (isDraftFilterActive() && meta.draft)) {
    return null;
  }
  return {
    slug: meta.slug,
    title: meta.title,
    excerpt: meta.excerpt,
    publishedAt: meta.publishedAt,
    content: readPostHtml(slug),
  };
}
