import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

function AboutSection({ content, services }) {
  return (
    <motion.section
      className="section section-light"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
      id="about"
    >
      <SectionHeading
        fullWidth
        eyebrow={content.heading}
        title={content.title}
        description={content.body}
        align="center"
      />

      <div
        className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[0.8rem]"
        aria-label="What I do"
      >
        {services.items.map((service, index) => (
          <motion.article
            className="rounded-2xl border border-[rgba(139,170,204,0.28)] bg-[rgba(19,51,83,0.52)] p-4"
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.08, duration: 0.45 }}
          >
            <h3 className="m-0 font-display">{service.title}</h3>
            <p className="mt-[0.55rem] mb-0 text-[#c2d2e4]">{service.description}</p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}

export default AboutSection
