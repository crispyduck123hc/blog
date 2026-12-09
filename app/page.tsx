export default function Home() {
  return (
    <div className="min-h-screen bg-black font-sans text-white">
      {/* Header */}
      <header className="flex items-center justify-end px-8 py-6">
        <nav className="flex gap-6 text-sm text-zinc-300">
          <a href="#posts" className="transition-colors hover:text-white">
            Posts
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-8">
        <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl"> Blog </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400"> Find out about what I am doing</p>
        <a
          href="#posts"
          className="mt-10 rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition-colors hover:bg-white hover:text-black"
        >
          Read the latest ↓
        </a>
      </section>

      {/* Posts */}
      <section id="posts" className="border-t border-white/10 px-8 py-24">
        <h2 className="text-sm uppercase tracking-[0.3em] text-zinc-400">Latest Posts</h2>
        <div className="mt-8 flex max-w-2xl flex-col divide-y divide-white/10">
          {[
            { title: "December 2026"},
          ].map((p) => (
            <a
              key={p.title}
              href="/blog"
              className="group flex items-baseline justify-between gap-6 py-5"
            >
              <span className="text-lg font-medium transition-colors group-hover:text-zinc-300">
                {p.title}
              </span>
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
    </div>
  );
}
