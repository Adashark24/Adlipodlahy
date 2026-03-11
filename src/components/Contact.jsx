function Contact({ content }) {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="overflow-hidden rounded-[2rem] bg-zinc-950 px-6 py-10 text-white shadow-[0_20px_60px_rgba(24,24,27,0.28)] sm:px-10 sm:py-14 lg:px-14">
          <div className="pointer-events-none absolute" />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="mb-4 inline-flex rounded-full border border-lime-300/30 bg-lime-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-lime-300">
                {content.eyebrow}
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {content.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">{content.description}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="tel:+421914266221" className="button-primary shadow-[0_0_30px_rgba(132,255,95,0.22)]">
                  {content.primaryPhone}
                </a>
                <a
                  href="mailto:adlipodlahy@outlook.com"
                  className="button-secondary border-zinc-600 bg-zinc-900/60 text-white hover:border-lime-400 hover:bg-zinc-900"
                >
                  {content.email}
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {content.cards.map((card, index) => (
                <div
                  key={card.title}
                  className={`rounded-3xl border p-5 ${
                    index === 3
                      ? 'border-lime-400/20 bg-lime-400/10'
                      : 'border-white/10 bg-zinc-900/70'
                  }`}
                >
                  <p className="text-sm uppercase tracking-[0.24em] text-lime-300">{card.title}</p>
                  <p className="mt-3 break-all text-base font-semibold text-white sm:text-lg">
                    {card.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
