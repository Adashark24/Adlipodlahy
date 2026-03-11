function Footer({ links, brand, tagline, navAriaLabel }) {
  return (
    <footer className="border-t border-zinc-300/80 py-8">
      <div className="section-shell flex flex-col gap-4 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-zinc-950">{brand}</p>
          <p className="mt-1">{tagline}</p>
        </div>
        <nav aria-label={navAriaLabel} className="flex flex-wrap gap-4">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-lime-600">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export default Footer
