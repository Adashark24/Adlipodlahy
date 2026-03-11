function Services({ content }) {
  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="max-w-2xl">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-copy mt-5">{content.description}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {content.items.map((item) => (
            <article key={item.title} className="surface-card overflow-hidden">
              <div className={`h-52 w-full ${item.mediaFit === 'contain' ? 'bg-zinc-100 p-4' : ''}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={`h-full w-full ${item.mediaFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
