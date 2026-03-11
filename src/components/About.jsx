function About({ content }) {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="surface-card grid gap-10 overflow-hidden p-8 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:p-14">
          <div>
            <span className="eyebrow">{content.eyebrow}</span>
            <h2 className="section-title">{content.title}</h2>
            {content.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={`section-copy ${index === 0 ? 'mt-5' : 'mt-4'}`}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-zinc-950 p-6 text-white shadow-[0_0_40px_rgba(132,255,95,0.08)]">
              <p className="text-sm uppercase tracking-[0.24em] text-lime-300">{content.reasonsTitle}</p>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-zinc-200">
                {content.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-lime-300/40 bg-lime-50/80 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-lime-700">{content.processTitle}</p>
              <ol className="mt-5 space-y-4 text-sm leading-7 text-zinc-700">
                {content.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-white/85 p-6 sm:col-span-2">
              <p className="text-lg font-semibold text-zinc-950">{content.noteTitle}</p>
              <p className="mt-2 text-sm leading-7 text-zinc-600">{content.noteDescription}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
