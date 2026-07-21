import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { ShootingStar, StarSprinkle } from './Decorations'

function ContactSection({ content }) {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    if (data.get('_honey')) return

    setStatus('sending')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${content.email}`, {
        method: 'POST',
        signal: AbortSignal.timeout?.(20000),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          _subject: `Portfolio inquiry from ${data.get('name')}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      if (!response.ok) throw new Error(`FormSubmit responded with ${response.status}`)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <motion.section
      className="section section-light relative overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      id="contact"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <ShootingStar className="absolute right-[8%] top-6 w-36 max-[640px]:hidden" delay={4} repeatDelay={11} />
        <StarSprinkle className="absolute right-[4%] bottom-8 w-44 opacity-70 max-[900px]:hidden" />
      </div>
      <SectionHeading
        eyebrow={content.heading}
        title={content.title}
        description={content.description}
        className="relative z-[1]"
      />
      <div className="relative z-[1] mt-4 grid grid-cols-[2.2fr_1fr] gap-[0.95rem] max-[900px]:grid-cols-1">
        <form className="grid gap-[0.7rem]" onSubmit={handleSubmit}>
          <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
          <label className="grid gap-[0.35rem] font-semibold text-[#d7e7f8]">
            Name
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              className="w-full border border-[rgba(123,147,180,0.48)] rounded-[0.7rem] px-[0.72rem] py-[0.66rem] bg-[rgba(12,33,55,0.9)] text-[#e8f3ff] font-[inherit] placeholder:text-[rgba(197,214,236,0.72)]"
            />
          </label>
          <label className="grid gap-[0.35rem] font-semibold text-[#d7e7f8]">
            Email
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              required
              className="w-full border border-[rgba(123,147,180,0.48)] rounded-[0.7rem] px-[0.72rem] py-[0.66rem] bg-[rgba(12,33,55,0.9)] text-[#e8f3ff] font-[inherit] placeholder:text-[rgba(197,214,236,0.72)]"
            />
          </label>
          <label className="grid gap-[0.35rem] font-semibold text-[#d7e7f8]">
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Tell me about your project"
              required
              className="w-full border border-[rgba(123,147,180,0.48)] rounded-[0.7rem] px-[0.72rem] py-[0.66rem] bg-[rgba(12,33,55,0.9)] text-[#e8f3ff] font-[inherit] placeholder:text-[rgba(197,214,236,0.72)]"
            />
          </label>
          <button
            className="btn btn-primary w-fit disabled:opacity-60 disabled:cursor-wait"
            type="submit"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'success' ? (
            <motion.p
              role="status"
              className="m-0 flex items-center gap-[0.45rem] font-semibold text-[#9be3c1]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <motion.svg
                className="h-[1.05rem] w-[1.05rem]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ x: -8, y: 6, rotate: -14 }}
                animate={{ x: 0, y: 0, rotate: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <path d="M22 2 11 13" />
                <path d="M22 2 15 22l-4-9-9-4Z" />
              </motion.svg>
              Message sent! I will get back to you soon.
            </motion.p>
          ) : null}
          {status === 'error' ? (
            <p role="alert" className="m-0 text-[#f2b8c6]">
              Something went wrong sending your message. Please email me directly at{' '}
              <a href={`mailto:${content.email}`} className="font-bold text-[#88d7ef] no-underline">
                {content.email}
              </a>
              .
            </p>
          ) : null}
        </form>
        <aside
          className="rounded-[0.8rem] bg-[rgba(14,38,64,0.82)] border border-[rgba(123,158,197,0.3)] p-[0.9rem] self-start"
          aria-label="Contact details"
        >
          <p className="m-0 text-[#9fb7d5] text-[0.82rem] uppercase tracking-[0.08em]">Email</p>
          <a href={`mailto:${content.email}`} className="inline-block mt-[0.3rem] text-[#88d7ef] no-underline font-bold">
            {content.email}
          </a>
          {content.resume ? (
            <>
              <p className="mt-[0.75rem] mb-0 border-t border-[rgba(123,158,197,0.25)] pt-[0.7rem] text-[#9fb7d5] text-[0.82rem] uppercase tracking-[0.08em]">
                Resume
              </p>
              <div className="mt-[0.3rem] flex flex-wrap items-center gap-x-[0.6rem] gap-y-[0.2rem]">
                <a
                  href={content.resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[#88d7ef] no-underline font-bold"
                >
                  {content.resume.viewLabel}
                </a>
                <span className="text-[rgba(159,183,213,0.5)]" aria-hidden="true">·</span>
                <a
                  href={content.resume.href}
                  download={content.resume.fileName}
                  className="inline-block text-[#88d7ef] no-underline font-bold"
                >
                  {content.resume.downloadLabel}
                </a>
              </div>
            </>
          ) : null}
          <p className="mt-[0.75rem] mb-0 border-t border-[rgba(123,158,197,0.25)] pt-[0.7rem] text-[0.8rem] leading-[1.5] text-[#9fb7d5]">
            Note: this form runs on a free email service and may occasionally be unavailable. If your
            message does not go through, please email me directly.
          </p>
        </aside>
      </div>
    </motion.section>
  )
}

export default ContactSection
