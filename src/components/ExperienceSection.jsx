import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

function isNAValue(value) {
  return typeof value === 'string' && value.trim().toUpperCase() === 'NA'
}

function renderDate(date) {
  const parts = date.split(/\s*-\s*/)

  if (parts.length < 2) {
    return date
  }

  const first = parts[0]
  const second = parts.slice(1).join(' - ')

  return (
    <span className="inline-flex flex-wrap justify-end items-baseline gap-x-[0.35em] gap-y-[0.05em] max-[720px]:justify-start">
      <span className="whitespace-nowrap">{first}</span>
      <span className="whitespace-nowrap">- {second}</span>
    </span>
  )
}

function renderDescription(description) {
  if (typeof description !== 'string') {
    return description
  }

  return description.split('\n').map((line, index) => (
    <span key={index}>
      {line}
      {index < description.split('\n').length - 1 && <br />}
    </span>
  ))
}

function ExperienceSection({ content }) {
  return (
    <motion.section
      className="section section-light"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      id="experience"
    >
      <div className="grid grid-cols-[minmax(260px,0.95fr)_minmax(0,1.35fr)] gap-6 items-start max-[980px]:grid-cols-1">
        <div className="sticky top-4 grid gap-4 max-[980px]:static">
          <SectionHeading eyebrow={content.heading} title={content.title} description={content.body} />
          <a className="btn btn-primary w-fit" href={content.resume.href}>
            {content.resume.label}
          </a>
        </div>

        <div className="relative grid gap-[1.4rem] pl-[0.2rem]" aria-label="Work experience timeline">
          {/* Vertical timeline line */}
          <div
            className="absolute left-[9.55rem] top-[1.045rem] bottom-[1.045rem] w-px bg-[rgba(140,170,205,0.28)] max-[720px]:left-[0.475rem] max-[720px]:top-[1.925rem] max-[720px]:bottom-[0.475rem]"
            aria-hidden="true"
          />

          {content.items.map((item) => {
            const showDate = !isNAValue(item.date)
            const showCompany = !isNAValue(item.company)

            return (
              <article
                className="relative grid grid-cols-[8rem_1.1rem_1fr] gap-4 items-start max-[720px]:grid-cols-1 max-[720px]:gap-[0.45rem] max-[720px]:pl-[1.2rem]"
                key={`${item.role}-${item.company}`}
              >
                <p className="m-0 mt-[0.57rem] pt-[0.15rem] text-[#aeb9ca] text-[0.7rem] font-bold tracking-[0.04em] uppercase text-right max-[720px]:text-left">
                  {showDate ? renderDate(item.date) : ''}
                </p>
                <span
                  className="w-[0.95rem] h-[0.95rem] justify-self-center rounded-full bg-[#344257] border-[3px] border-[#f4f8ff] shadow-[0_0_0_1px_rgba(74,92,118,0.28)] mt-[0.57rem] z-[1] max-[720px]:absolute max-[720px]:left-0 max-[720px]:top-[1.45rem]"
                  aria-hidden="true"
                />
                <div className="pt-[0.15rem] pb-[0.1rem]">
                  <h3 className="m-0 text-white text-[clamp(1.1rem,2vw,1.45rem)] leading-[1.25]">
                    {showCompany ? `${item.role} at ${item.company}` : item.role}
                  </h3>
                  <p className="mt-[0.7rem] mb-0 text-[#bed0e7] leading-[1.75] max-w-[44rem]">
                    {renderDescription(item.description)}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}

export default ExperienceSection
