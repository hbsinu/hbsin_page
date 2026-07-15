import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { SaturnPlanet, ShootingStar, StarSprinkle } from './Decorations'

const gridVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

const visualBg = [
  "bg-[radial-gradient(circle_at_30%_18%,rgba(255,255,255,0.64),transparent_44%),linear-gradient(135deg,#d5dcf7,#b6c4eb)]",
  "bg-[radial-gradient(circle_at_78%_22%,rgba(255,255,255,0.62),transparent_43%),linear-gradient(135deg,#bfd9ff,#8cb3ea)]",
  "bg-[radial-gradient(circle_at_24%_20%,rgba(255,255,255,0.58),transparent_45%),linear-gradient(140deg,#d3e7db,#b7d5c5)]",
  "bg-[radial-gradient(circle_at_74%_15%,rgba(255,255,255,0.58),transparent_45%),linear-gradient(135deg,#e6ced6,#d8b1be)]",
]

function getSiteMeta(sampleUrl) {
  if (typeof sampleUrl !== 'string' || sampleUrl.length === 0) {
    return {
      label: 'sample.site',
      faviconUrl: 'https://www.google.com/s2/favicons?domain=example.com&sz=64',
    }
  }

  try {
    const parsed = new URL(sampleUrl)
    return {
      label: parsed.hostname.replace(/^www\./, ''),
      faviconUrl: `https://www.google.com/s2/favicons?domain=${parsed.hostname}&sz=64`,
    }
  } catch {
    return {
      label: sampleUrl.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0] || 'sample.site',
      faviconUrl: 'https://www.google.com/s2/favicons?domain=example.com&sz=64',
    }
  }
}

function ProjectsSection({ content }) {
  const [activeCategory, setActiveCategory] = useState(content.allLabel)

  const categories = useMemo(
    () => [content.allLabel, ...new Set(content.items.map((item) => item.category))],
    [content],
  )

  const filteredProjects =
    activeCategory === content.allLabel
      ? content.items
      : content.items.filter((item) => item.category === activeCategory)

  return (
    <section
      className="section relative overflow-hidden p-[clamp(1.25rem,2.4vw,2rem)] border border-[rgba(179,152,97,0.25)] bg-[linear-gradient(160deg,#152745_10%,#0f2236_100%)]"
      id="projects"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <SaturnPlanet className="absolute -right-8 top-4 h-32 w-32 opacity-70 max-[900px]:hidden" />
        <StarSprinkle className="absolute left-[4%] top-8 w-40 opacity-80" />
        <ShootingStar className="absolute right-[22%] top-10 w-36 max-[640px]:hidden" delay={2} repeatDelay={10} />
      </div>

      <SectionHeading eyebrow={content.heading} title={content.title} align="center" className="relative z-[1]" />

      <nav className="relative z-[1] flex gap-[0.65rem] justify-center flex-wrap my-[1.2rem]" aria-label="Project categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`border rounded-full px-[0.88rem] py-[0.44rem] font-[inherit] cursor-pointer transition-[background-color,border-color,color] duration-200 ${
              category === activeCategory
                ? 'bg-[rgba(240,194,116,0.22)] text-[#fff2d6] border-[rgba(240,194,116,0.52)]'
                : 'border-[rgba(176,196,221,0.4)] bg-[rgba(18,35,59,0.66)] text-[#c8d8ea] hover:bg-[rgba(240,194,116,0.22)] hover:text-[#fff2d6] hover:border-[rgba(240,194,116,0.52)]'
            }`}
          >
            {category}
          </button>
        ))}
      </nav>

      <motion.div
        className="relative z-[1] grid grid-cols-2 gap-[0.95rem] max-[900px]:grid-cols-1"
        variants={gridVariants}
        initial="hidden"
        animate="show"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const bg = visualBg[index % visualBg.length]
            const site = getSiteMeta(project.sampleUrl)

            return (
              <motion.article
                key={project.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: 14, transition: { duration: 0.2 } }}
                whileHover={{ scale: 1.01, y: -3 }}
                className={`group relative overflow-hidden rounded-[0.45rem] border border-[rgba(167,189,218,0.2)] bg-[#dde3ee] grid grid-cols-1 ${index < 2 ? 'col-span-2 max-[900px]:col-span-1' : ''}`}
              >
                <div className="grid content-start gap-[0.45rem] p-[1.05rem_1.05rem_0.95rem]">
                  <div className="flex items-center justify-between gap-[0.7rem] flex-wrap">
                    <span className="text-[0.63rem] font-bold tracking-[0.1em] uppercase text-[#7d87c2]">
                      {project.category}
                    </span>
                    <a
                      href={project.sampleUrl || project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-[0.38rem] rounded-full border border-[rgba(110,128,157,0.35)] bg-[rgba(250,253,255,0.72)] px-[0.52rem] py-[0.2rem] text-[0.69rem] font-semibold text-[#3e506e] no-underline"
                      aria-label={`Open live demo for ${project.title}`}
                    >
                      <img
                        src={site.faviconUrl}
                        alt=""
                        className="w-[0.85rem] h-[0.85rem] rounded-[0.15rem]"
                        loading="lazy"
                        aria-hidden="true"
                      />
                      <span>{site.label}</span>
                    </a>
                  </div>
                  <span className="text-[0.63rem] font-bold tracking-[0.1em] uppercase text-[#7d87c2]">
                    Live Demo
                  </span>
                  <h3 className="m-0 text-[clamp(1.15rem,2vw,1.82rem)] leading-[1.15] text-[#16263f] max-[640px]:text-[clamp(1.04rem,6vw,1.34rem)]">
                    {project.title}
                  </h3>
                  <p className="mt-[0.1rem] mb-0 text-[#4d607d] leading-[1.55]">
                    {project.description}
                  </p>
                  {project.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-[0.32rem] mt-[0.25rem]">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[rgba(110,128,157,0.32)] bg-[rgba(250,253,255,0.62)] px-[0.5rem] py-[0.14rem] text-[0.66rem] font-semibold text-[#4d607d]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-[0.45rem]">
                    <a
                      href={project.href}
                      {...(project.href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="inline-flex w-fit rounded-[0.35rem] px-[0.72rem] py-[0.44rem] bg-[#7f70c5] text-[#eef4ff] no-underline font-semibold text-[0.78rem]"
                    >
                      See Project
                    </a>
                  </div>
                </div>

                <div
                  className={`relative overflow-hidden ${bg} min-h-[240px] max-[900px]:min-h-[200px] border-t border-[rgba(117,139,170,0.2)]`}
                  aria-hidden="true"
                >
                  {project.screenshots ? (
                    <>
                      <img
                        src={project.screenshots.desktop}
                        alt=""
                        loading="lazy"
                        className="absolute left-[5%] top-[11%] w-[72%] rotate-[-2deg] rounded-[0.5rem] border border-[rgba(26,42,67,0.22)] shadow-[0_16px_34px_rgba(24,38,64,0.35)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-1deg]"
                      />
                      <img
                        src={project.screenshots.mobile}
                        alt=""
                        loading="lazy"
                        className="absolute right-[5%] top-[22%] w-[20%] rotate-[4deg] rounded-[0.55rem] border border-[rgba(26,42,67,0.28)] shadow-[0_18px_36px_rgba(24,38,64,0.42)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[6deg]"
                      />
                    </>
                  ) : (
                    <>
                      <div className="absolute rounded-[0.42rem] border border-[rgba(26,42,67,0.16)] shadow-[0_8px_18px_rgba(38,54,82,0.16)] bg-[linear-gradient(180deg,#f9fbff,#ecf3ff)] w-[56%] h-[52%] right-[12%] top-[26%]" />
                      <div className="absolute rounded-[0.42rem] border border-[rgba(26,42,67,0.16)] shadow-[0_8px_18px_rgba(38,54,82,0.16)] bg-[linear-gradient(180deg,#f9fbff,#ecf3ff)] w-[36%] h-[36%] left-[10%] top-[38%]" />
                      <div className="absolute rounded-[0.42rem] border border-[rgba(26,42,67,0.16)] shadow-[0_8px_18px_rgba(38,54,82,0.16)] bg-[linear-gradient(180deg,#f9fbff,#ecf3ff)] w-[20%] h-[24%] right-[48%] bottom-[14%]" />
                    </>
                  )}
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

export default ProjectsSection
