import { motion } from 'framer-motion'
import { ShootingStar } from './Decorations'

const POINTS = [
  [58, 30],
  [52, 84],
  [60, 138],
  [168, 26],
  [174, 82],
  [166, 136],
  [20, 58],
  [214, 112],
]

const EDGES = [
  [6, 0],
  [0, 1],
  [1, 2],
  [1, 4],
  [3, 4],
  [4, 5],
  [5, 7],
]

const HUB_STARS = [1, 4]

const BACKDROP_STARS = [
  [80, 84, 1.4, 0.2],
  [220, 210, 1, 1.6],
  [150, 518, 1.2, 2.8],
  [340, 616, 1, 0.9],
  [550, 56, 1.1, 2.2],
  [700, 126, 1.4, 0.5],
  [880, 70, 1, 1.3],
  [930, 266, 1.3, 3.1],
  [800, 462, 1, 0.1],
  [900, 602, 1.2, 1.9],
  [450, 658, 1.1, 3.5],
  [50, 336, 1, 2.5],
]

function Preloader({ fading = false }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 grid min-h-[100svh] place-content-center gap-[1.2rem] p-4 pointer-events-none bg-[radial-gradient(circle_at_30%_25%,rgba(69,136,201,0.24),transparent_36%),radial-gradient(circle_at_78%_22%,rgba(245,182,64,0.17),transparent_30%),linear-gradient(180deg,#091426_0%,#0b1528_100%)]"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      initial={{ opacity: 1 }}
      animate={{ opacity: fading ? 0 : 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {BACKDROP_STARS.map(([x, y, r, delay], index) => (
          <circle key={index} cx={x} cy={y} r={r} fill="#cfe4ff" opacity="0.2">
            <animate
              attributeName="opacity"
              values="0.1;0.6;0.1"
              dur={`${2.4 + (index % 4) * 0.7}s`}
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
      <ShootingStar className="absolute right-[14%] top-[20%] w-36" delay={0.8} repeatDelay={2.5} />

      <div className="grid place-items-center" aria-hidden="true">
        <motion.div
          className="h-[270px] w-[270px] rounded-full bg-[radial-gradient(circle,rgba(245,182,64,0.13),transparent_62%)] [grid-area:1/1]"
          animate={{ opacity: [0.4, 0.95, 0.4], scale: [0.92, 1.06, 0.92] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.svg
          className="h-[300px] w-[300px] [grid-area:1/1]"
          viewBox="0 0 340 340"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="170" cy="170" r="150" stroke="rgba(136,215,239,0.18)" strokeWidth="1" strokeDasharray="3 9" />
          <circle cx="170" cy="20" r="3" fill="rgba(245,182,64,0.75)" />
          <circle cx="320" cy="170" r="2" fill="rgba(207,228,255,0.6)" />
        </motion.svg>
        <svg className="w-[min(58vw,240px)] [grid-area:1/1]" viewBox="0 0 234 166" fill="none">
          {EDGES.map(([a, b], index) => (
            <motion.line
              key={index}
              x1={POINTS[a][0]}
              y1={POINTS[a][1]}
              x2={POINTS[b][0]}
              y2={POINTS[b][1]}
              stroke="rgba(191,217,255,0.45)"
              strokeWidth="1.1"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.13, duration: 0.32, ease: 'easeOut' }}
            />
          ))}
          {POINTS.map(([x, y], index) => {
            const isHub = HUB_STARS.includes(index)
            return (
              <g key={index}>
                <motion.circle
                  cx={x}
                  cy={y}
                  fill={isHub ? '#f5d696' : '#cfe4ff'}
                  initial={{ r: 0, opacity: 0 }}
                  animate={{ r: isHub ? 3.4 : 2.4, opacity: 1 }}
                  transition={{ delay: 0.12 + index * 0.07, duration: 0.35, ease: 'backOut' }}
                />
                <motion.circle
                  cx={x}
                  cy={y}
                  stroke={isHub ? 'rgba(245,182,64,0.4)' : 'rgba(191,217,255,0.3)'}
                  strokeWidth="1"
                  initial={{ r: 0, opacity: 0 }}
                  animate={{ r: [0, 7.5, 5.5], opacity: [0, 0.8, 0.35] }}
                  transition={{ delay: 0.12 + index * 0.07, duration: 0.6, ease: 'easeOut' }}
                />
              </g>
            )
          })}
        </svg>
      </div>

      <motion.p
        className="relative m-0 text-center text-[0.85rem] uppercase tracking-[0.22em] text-[#c7d9ee]"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5, ease: 'easeOut' }}
      >
        Aligning the stars
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          …
        </motion.span>
      </motion.p>
    </motion.div>
  )
}

export default Preloader
