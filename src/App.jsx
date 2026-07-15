import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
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
  const [showPreloader, setShowPreloader] = useState(true)

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setIsLoading(false), 1800)
    const removeTimer = window.setTimeout(() => setShowPreloader(false), 2400)

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      {showPreloader ? <Preloader fading={!isLoading} /> : null}
      {!isLoading ? (
        <motion.div
          className="portfolio-app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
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
        </motion.div>
      ) : null}
    </MotionConfig>
  )
}

export default App
