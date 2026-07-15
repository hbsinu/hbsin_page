import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

function SkillsSection({ content }) {
  return (
    <motion.section
      className="section section-light"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
    >
      <SectionHeading eyebrow={content.heading} title={content.title} />
      <div className="mt-4 grid gap-[0.9rem]">
        {content.items.map((skill) => (
          <article
            className="grid gap-[0.55rem] p-[0.9rem] rounded-[0.85rem] border border-[rgba(125,158,193,0.28)] bg-[rgba(14,36,59,0.72)]"
            key={skill.id}
          >
            <div className="flex justify-between items-center">
              <h3 className="m-0 text-[1rem]">{skill.label}</h3>
              <span className="text-[#b8cbe0] text-[0.86rem] font-bold">{skill.value}%</span>
            </div>
            <div
              className="w-full h-[0.56rem] bg-[rgba(157,177,205,0.34)] rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <motion.div
                className="h-full rounded-[inherit] bg-[linear-gradient(120deg,#1f7a8f,#4ba3c7)]"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.value}%` }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
              />
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  )
}

export default SkillsSection
