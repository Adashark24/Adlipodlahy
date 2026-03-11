function Gallery({ content }) {
  return (
    <section id="references" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{content.eyebrow}</span>
            <h2 className="section-title">{content.title}</h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-zinc-600">{content.description}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {content.items.map((item) => (
            <figure key={item.title} className="surface-card overflow-hidden">
              <img src={item.image} alt={item.title} className="h-80 w-full object-cover" />
              <figcaption className="p-6">
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
