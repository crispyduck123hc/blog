import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Header */}
      <header className="flex items-center justify-end px-8 py-6">
        <nav className="flex gap-6 text-sm text-faint">
          <a href="#posts" className="transition-colors hover:text-foreground">
            Posts
          </a>
          <a href="#contact" className="transition-colors hover:text-foreground">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-8">
        <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl"> Blog </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted"> Find out about what I am doing</p>
        <a
          href="#posts"
          className="mt-10 rounded-full border border-line-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
        >
          Read the latest ↓
        </a>
      </section>

      {/* Posts */}
      <section id="posts" className="border-t border-line px-8 py-24">
        <h2 className="text-sm uppercase tracking-[0.3em] text-muted">Latest Posts</h2>
        <div className="mt-8 flex max-w-2xl flex-col divide-y divide-line">
          {[
            { title: "December 2026"},
          ].map((p) => (
            <Link
              key={p.title}
              href="/blog"
              className="group flex items-baseline justify-between gap-6 py-5"
            >
              <span className="text-lg font-medium transition-colors group-hover:text-faint">
                {p.title}
              </span>
            </Link>
          ))}
        </div>
        <Link href="/blog" className="mt-8 inline-block text-sm text-muted hover:text-foreground">
          All posts →
        </Link>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-line px-8 py-24">
        <h2 className="text-sm uppercase tracking-[0.3em] text-muted">Contact</h2>
        <p className="mt-6 inline-block text-muted">
          hcao06@gmail.com
        </p>
      </section>
    </div>
  );
}
