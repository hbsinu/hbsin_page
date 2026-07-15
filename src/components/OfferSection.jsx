import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

const toneBg = {
  rose: 'bg-[linear-gradient(135deg,rgba(61,26,43,0.78),rgba(25,35,53,0.88))]',
  blue: 'bg-[linear-gradient(135deg,rgba(21,48,68,0.82),rgba(20,34,58,0.88))]',
  gold: 'bg-[linear-gradient(135deg,rgba(61,49,21,0.78),rgba(25,35,53,0.88))]',
  green: 'bg-[linear-gradient(135deg,rgba(28,53,37,0.78),rgba(25,35,53,0.88))]',
  violet: 'bg-[linear-gradient(135deg,rgba(48,33,61,0.78),rgba(25,35,53,0.88))]',
}

function OfferSection({ content }) {
  return (
    <motion.section
      className="section section-light"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      id="offerings"
    >
      <div className="grid grid-cols-[minmax(260px,0.9fr)_minmax(0,1.25fr)] gap-[1.4rem] items-start max-[980px]:grid-cols-1">
        <div className="sticky top-4 grid gap-4 max-[980px]:static">
          <SectionHeading eyebrow={content.heading} title={content.title} description={content.body} />
          <a className="btn btn-primary w-fit" href={content.cta.href}>
            {content.cta.label}
          </a>
        </div>

        <div className="grid gap-[0.95rem]" aria-label="Service offerings">
          {content.items.map((item) => (
            <article
              key={item.title}
              className={`grid grid-cols-[auto_1fr] gap-4 items-start px-[1.2rem] py-[1.15rem] rounded-2xl border border-[rgba(131,162,196,0.26)] shadow-[inset_0_0_0_1px_rgba(227,238,249,0.03)] max-[640px]:grid-cols-1 ${toneBg[item.tone] ?? 'bg-[rgba(17,39,63,0.75)]'}`}
            >
              <span
                className="w-12 h-12 rounded-full grid place-items-center border border-[rgba(151,176,204,0.35)] text-[#f4f9ff] text-[1.25rem] bg-[rgba(12,28,49,0.8)] max-[640px]:w-[2.6rem] max-[640px]:h-[2.6rem]"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div>
                <h3 className="m-0 text-[#eaf1fb] text-[1.04rem]">{item.title}</h3>
                <p className="mt-[0.45rem] mb-0 text-[#bfd0e2] leading-[1.65]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default OfferSection
