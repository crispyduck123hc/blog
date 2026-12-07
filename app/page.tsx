export default function Home() {
  return (
    <div className="min-h-screen bg-black font-sans text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        <span className="text-lg font-semibold tracking-tight">{"{ Your Name }"}</span>
        <nav className="flex gap-6 text-sm text-zinc-300">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#posts" className="transition-colors hover:text-white">
            Posts
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex min-h-[70vh] flex-col items-start justify-center px-8">
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
          Placeholder · Blog · Notes
        </p>
        <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Replace this with your headline — a short line that says what this blog is about.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
          This is placeholder body text. Two or three sentences introducing yourself, what you
          write about, and why someone should keep scrolling.
        </p>
        <a
          href="#posts"
          className="mt-10 rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition-colors hover:bg-white hover:text-black"
        >
          Read the latest ↓
        </a>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/10 px-8 py-24">
        <h2 className="text-sm uppercase tracking-[0.3em] text-zinc-400">About</h2>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-zinc-200">
          Placeholder paragraph about who you are and what you do. This section scrolls into
          view naturally — everything on this page is stacked vertically for simple top-to-bottom
          reading.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">
          A second placeholder paragraph if you want one — interests, background, what readers
          can expect from the blog.
        </p>
      </section>

      {/* Posts */}
      <section id="posts" className="border-t border-white/10 px-8 py-24">
        <h2 className="text-sm uppercase tracking-[0.3em] text-zinc-400">Latest Posts</h2>
        <div className="mt-8 flex max-w-2xl flex-col divide-y divide-white/10">
          {[
            { title: "Placeholder post title one", meta: "Date · 5 min read" },
            { title: "Placeholder post title two", meta: "Date · 3 min read" },
            { title: "Placeholder post title three", meta: "Date · 7 min read" },
          ].map((p) => (
            <a
              key={p.title}
              href="/blog"
              className="group flex items-baseline justify-between gap-6 py-5"
            >
              <span className="text-lg font-medium transition-colors group-hover:text-zinc-300">
                {p.title}
              </span>
              <span className="shrink-0 text-sm text-zinc-500">{p.meta}</span>
            </a>
          ))}
        </div>
        <a href="/blog" className="mt-8 inline-block text-sm text-zinc-400 hover:text-white">
          All posts →
        </a>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10 px-8 py-24">
        <h2 className="text-sm uppercase tracking-[0.3em] text-zinc-400">Contact</h2>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-zinc-200">
          Placeholder line about getting in touch — email, socials, or whatever you prefer.
        </p>
        <a href="mailto:placeholder@example.com" className="mt-6 inline-block text-zinc-400 hover:text-white">
          placeholder@example.com
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 py-10 text-sm text-zinc-500">
        © {"{ Your Name }"} — placeholder footer
      </footer>
    </div>
  );
}
