function Navbar({ links, callLabel, navAriaLabel, currentLanguage, onLanguageChange, languages }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-zinc-950/85 backdrop-blur-xl">
      <div className="section-shell flex flex-wrap items-center justify-between gap-4 py-4">
        <a href="#home" className="font-display text-xl font-semibold tracking-tight text-white">
          AdLiPodlahy
        </a>
        <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-4">
          <nav
            aria-label={navAriaLabel}
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-6"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/10 hover:text-lime-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center rounded-full border border-zinc-700 bg-zinc-900/80 p-1">
            {languages.map((language) => (
              <button
                key={language.code}
                type="button"
                onClick={() => onLanguageChange(language.code)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  currentLanguage === language.code
                    ? 'bg-lime-400 text-zinc-950'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {language.label}
              </button>
            ))}
          </div>
          <a href="tel:+421914266221" className="button-primary">
            {callLabel}
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
