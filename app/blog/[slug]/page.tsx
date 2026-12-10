import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { VisitTracker } from "@/components/VisitTracker";
import { getPostBySlug } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

/**
 * Dynamic route: app/blog/[slug]/page.tsx → /blog/<slug>
 *
 * With `cacheComponents` enabled, accessing `params` outside a <Suspense>
 * boundary blocks prerendering. So the shell renders instantly and the
 * slug-dependent content streams in inside <Suspense>.
 */

async function PostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <h1 className="text-3xl font-semibold">{post.title}</h1>
      <time className="mt-2 block text-sm text-subtle">{formatDate(post.publishedAt)}</time>
      <article
        className="post-body mt-8"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      <VisitTracker path={`/blog/${post.slug}`} />
    </>
  );
}

export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <Suspense fallback={<p className="text-zinc-500">Loading…</p>}>
        <PostContent params={params} />
      </Suspense>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return { title: post?.title ?? "Not found" };
}
