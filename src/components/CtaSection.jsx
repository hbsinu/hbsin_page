import { motion } from 'framer-motion'

function CtaSection({ content }) {
  return (
    <motion.section
      className="section text-center p-[clamp(1.5rem,3vw,2.35rem)] border border-[rgba(168,184,206,0.3)] bg-[linear-gradient(135deg,rgba(233,244,251,0.12),rgba(22,46,71,0.85))]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="m-0 font-display text-[clamp(1.5rem,4vw,2.5rem)]">{content.title}</h2>
      <p className="mt-[0.7rem] mb-0 mx-auto max-w-[58ch] text-[#c6d7ea]">{content.description}</p>
      <a className="btn btn-primary mt-4" href={content.action.href}>
        {content.action.label}
      </a>
    </motion.section>
  )
}

export default CtaSection
