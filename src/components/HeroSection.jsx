import { motion } from 'framer-motion'
import { HeroOrnament } from './Decorations'

function HeroSection({ content }) {
  return (
    <motion.header
      className="section relative overflow-hidden text-left sm:text-center p-[clamp(2.1rem,7vw,4rem)_clamp(1.2rem,5vw,4rem)] text-text-main bg-[radial-gradient(circle_at_15%_20%,rgba(109,205,224,0.2),transparent_45%),radial-gradient(circle_at_85%_10%,rgba(248,190,102,0.16),transparent_38%),linear-gradient(130deg,#0f1f41_12%,#15345b_56%,#1e385a_100%)] border border-[rgba(128,167,212,0.34)]"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <HeroOrnament />
      <div className="relative z-[1]">
        <p className="m-0 text-[0.8rem] tracking-[0.09em] uppercase text-[rgba(219,236,255,0.8)]">
          {content.eyebrow}
        </p>

        <h1 className="mt-[0.55rem] mx-0 sm:mx-auto max-w-[18ch] text-[clamp(2.05rem,6vw,3.75rem)] leading-[1.2] font-display">
          {content.title}
        </h1>

        <p className="mt-[0.95rem] mx-0 sm:mx-auto max-w-[62ch] text-[clamp(1.25rem,4vw,1.4rem)] text-[rgba(227,236,248,0.9)]">
          {content.description}
        </p>

        <div className="mt-[1.45rem] flex justify-start sm:justify-center gap-[0.75rem] flex-wrap">
          <a className="btn btn-primary" href={content.primaryCta.href}>
            {content.primaryCta.label}
          </a>
          <a className="btn btn-ghost" href={content.secondaryCta.href}>
            {content.secondaryCta.label}
          </a>
        </div>

        <a
          className="mt-[1.35rem] ml-0 sm:mx-auto w-fit inline-flex flex-col items-start sm:items-center gap-[0.2rem] no-underline text-[rgba(220,236,255,0.9)] text-[0.78rem] tracking-[0.05em] uppercase"
          href={content.scrollCta.href}
          aria-label={content.scrollCta.ariaLabel}
        >
          <span>{content.scrollCta.label}</span>
          <svg
            className="w-[1.2rem] h-[1.2rem] stroke-current fill-none stroke-[1.8] stroke-linecap-round stroke-linejoin-round animate-hero-bounce"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </a>
      </div>
    </motion.header>
  )
}

export default HeroSection