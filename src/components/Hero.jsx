function Hero({ content }) {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hero-van.jpg"
          alt={content.imageAlt}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(9,9,11,0.94)_0%,rgba(24,24,27,0.78)_44%,rgba(24,24,27,0.3)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(132,255,95,0.22),transparent_28%)]" />
      </div>

      <div className="section-shell relative flex min-h-[calc(100vh-73px)] items-center py-20 sm:py-28">
        <div className="max-w-3xl text-white">
          <span className="mb-6 inline-flex rounded-full border border-lime-300/30 bg-lime-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-lime-300 backdrop-blur">
            {content.eyebrow}
          </span>
          <h1 className="max-w-2xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {content.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-200 sm:text-xl">{content.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="button-primary shadow-[0_0_30px_rgba(132,255,95,0.25)]">
              {content.primaryCta}
            </a>
            <a
              href="#references"
              className="button-secondary border-zinc-500 bg-zinc-950/35 text-white hover:border-lime-400 hover:bg-zinc-900/50"
            >
              {content.secondaryCta}
            </a>
          </div>
          <dl className="mt-12 grid gap-6 text-sm text-stone-200 sm:grid-cols-3">
            {content.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`rounded-2xl border p-4 backdrop-blur-sm ${
                  index === 2
                    ? 'border-lime-400/20 bg-lime-400/10'
                    : 'border-white/10 bg-zinc-950/35'
                }`}
              >
                <dt className={index === 2 ? 'text-lime-200' : 'text-zinc-400'}>{stat.label}</dt>
                <dd className="mt-1 text-2xl font-semibold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default Hero
