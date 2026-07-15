import { motion } from 'framer-motion'

function StatsSection({ stats }) {
  return (
    <section className="section py-2" aria-label="Portfolio metrics">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-[0.8rem]">
        {stats.map((item, index) => (
          <motion.article
            key={item.id}
            className="bg-surface-dark rounded-xl border border-surface-dark-border p-4"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
          >
            <strong className="block font-display text-[#f4fbff] text-3xl leading-none">
              {item.value}
            </strong>
            <span className="block mt-[0.35rem] text-[#afc2d9]">
              {item.label}
            </span>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default StatsSection