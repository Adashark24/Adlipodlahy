import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { languages, siteContent } from './content'

function App() {
  const [language, setLanguage] = useState(() => {
    if (typeof window === 'undefined') {
      return 'sk'
    }

    const storedLanguage = window.localStorage.getItem('adli-language')
    return storedLanguage && siteContent[storedLanguage] ? storedLanguage : 'sk'
  })

  const content = siteContent[language]

  useEffect(() => {
    window.localStorage.setItem('adli-language', language)
    document.documentElement.lang = language
    document.title = content.metaTitle

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', content.metaDescription)
    }
  }, [content.metaDescription, content.metaTitle, language])

  return (
    <div className="min-h-screen">
      <Navbar
        links={content.navLinks}
        callLabel={content.callLabel}
        navAriaLabel={content.navAriaLabel}
        currentLanguage={language}
        onLanguageChange={setLanguage}
        languages={languages}
      />
      <main>
        <Hero content={content.hero} />
        <Services content={content.services} />
        <Gallery content={content.gallery} />
        <About content={content.about} />
        <Contact content={content.contact} />
      </main>
      <Footer
        links={content.navLinks}
        brand="AdLiPodlahy"
        tagline={content.footerTagline}
        navAriaLabel={content.footerNavAriaLabel}
      />
    </div>
  )
}

export default App
