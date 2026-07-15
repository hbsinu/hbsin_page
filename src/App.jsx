import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import AboutSection from './components/AboutSection'
import { AmbientBackdrop } from './components/Decorations'
import ContactSection from './components/ContactSection'
import CtaSection from './components/CtaSection'
import FooterSection from './components/FooterSection'
import HeroSection from './components/HeroSection'
import ExperienceSection from './components/ExperienceSection'
import OfferSection from './components/OfferSection'
import Preloader from './components/Preloader'
import ProjectsSection from './components/ProjectsSection'
import { siteContent } from './content/siteContent'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => {
      setIsLoading(false)
    }, 900)

    return () => window.clearTimeout(loaderTimer)
  }, [])

  if (isLoading) {
    return <Preloader />
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-app">
        <AmbientBackdrop />
        <main>
          <HeroSection content={siteContent.hero} />
          <AboutSection content={siteContent.about} services={siteContent.services} />
          <ExperienceSection content={siteContent.experience} />
          <OfferSection content={siteContent.offerings} />
          {/* <StatsSection stats={siteContent.stats} /> */}
          {/* <SkillsSection content={siteContent.skills} /> */}
          <ProjectsSection content={siteContent.projects} />
          {/* <CtaSection content={siteContent.cta} /> */}
          <ContactSection content={siteContent.contact} />
        </main>

        <FooterSection content={siteContent.footer} />
      </div>
    </MotionConfig>
  )
}

export default App
