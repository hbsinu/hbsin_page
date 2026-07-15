import { motion } from 'framer-motion'

const STARS = [
  [86, 108, 1.6, 0],
  [202, 288, 1.1, 1.4],
  [317, 72, 1.3, 2.6],
  [446, 216, 1, 0.7],
  [634, 54, 1.5, 3.2],
  [749, 162, 1, 1.9],
  [878, 81, 1.2, 0.4],
  [1008, 252, 1.4, 2.2],
  [1123, 54, 1, 1.1],
  [1238, 180, 1.6, 3.6],
  [1339, 90, 1.1, 0.9],
  [130, 522, 1.2, 2.9],
  [1296, 495, 1.3, 1.6],
  [1368, 702, 1, 3.9],
  [72, 756, 1.4, 0.2],
  [230, 837, 1, 2.4],
  [1210, 828, 1.2, 1.2],
  [691, 864, 1.1, 3.1],
  [58, 342, 1.2, 1.8],
  [162, 660, 1, 3.4],
  [396, 810, 1.3, 0.5],
  [540, 396, 1, 2.7],
  [822, 594, 1.1, 1.3],
  [954, 738, 1.4, 3.8],
  [1062, 450, 1, 0.3],
  [1170, 630, 1.2, 2],
  [1404, 342, 1.1, 1],
  [30, 198, 1, 3],
]

export function ShootingStar({ className, delay = 0, repeatDelay = 8 }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 140 60"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0], x: [0, 90], y: [0, -34] }}
      transition={{ duration: 1.4, repeat: Infinity, repeatDelay, delay, ease: 'easeOut' }}
    >
      <path d="M8 52 68 22" stroke="rgba(245,214,150,0.55)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="68" cy="22" r="2.6" fill="#ffe3a6" />
    </motion.svg>
  )
}

export function SaturnPlanet({ className }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      animate={{ y: [0, -9, 0], rotate: [0, 3, 0] }}
      transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="70" cy="70" r="30" fill="rgba(245,182,64,0.12)" stroke="rgba(245,182,64,0.5)" strokeWidth="1.3" />
      <path d="M48 62c6 6 26 10 44-2" stroke="rgba(245,182,64,0.35)" strokeWidth="1" />
      <ellipse cx="70" cy="70" rx="56" ry="16" stroke="rgba(136,215,239,0.45)" strokeWidth="1.3" transform="rotate(-18 70 70)" />
      <circle cx="118" cy="52" r="2" fill="#cfe4ff" opacity="0.8" />
    </motion.svg>
  )
}

const SPRINKLE = [
  [12, 18, 1.6, 0],
  [44, 8, 1.1, 1.2],
  [78, 26, 1.4, 2.1],
  [104, 10, 1, 0.6],
  [130, 30, 1.2, 2.8],
  [26, 44, 1, 1.7],
  [96, 48, 1.3, 3.4],
  [142, 54, 1, 0.9],
]

export function StarSprinkle({ className }) {
  return (
    <svg className={className} viewBox="0 0 156 64" fill="none" aria-hidden="true">
      {SPRINKLE.map(([x, y, r, delay], index) => (
        <circle key={index} cx={x} cy={y} r={r} fill="#cfe4ff" opacity="0.25">
          <animate
            attributeName="opacity"
            values="0.12;0.7;0.12"
            dur={`${2.8 + (index % 4) * 0.8}s`}
            begin={`${delay}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
      <path d="M70 40l1.8 4.4L76 46l-4.2 1.6L70 52l-1.8-4.4L64 46l4.2-1.6Z" fill="rgba(245,182,64,0.5)">
        <animate attributeName="opacity" values="0.2;0.9;0.2" dur="3.6s" repeatCount="indefinite" />
      </path>
    </svg>
  )
}

export function AmbientBackdrop() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        className="absolute -left-48 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(245,182,64,0.1),transparent_62%)]"
        animate={{ x: [0, 36, 0], y: [0, 22, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[-14rem] top-[22%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(88,150,214,0.13),transparent_60%)]"
        animate={{ x: [0, -30, 0], y: [0, 34, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute bottom-[-16rem] left-[18%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(127,112,197,0.12),transparent_62%)]"
        animate={{ x: [0, 24, 0], y: [0, -26, 0] }}
        transition={{ duration: 31, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="1310" cy="120" r="260" stroke="rgba(136,215,239,0.07)" strokeWidth="1" fill="none" />
        <circle cx="90" cy="820" r="210" stroke="rgba(245,182,64,0.06)" strokeWidth="1" fill="none" strokeDasharray="5 11" />
        {STARS.map(([x, y, r, delay], index) => (
          <circle key={index} cx={x} cy={y} r={r} fill="#cfe4ff" opacity="0.2">
            <animate
              attributeName="opacity"
              values="0.08;0.55;0.08"
              dur={`${3.2 + (index % 5) * 0.9}s`}
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
      <ShootingStar className="absolute left-[6%] top-[16%] w-36" delay={3} repeatDelay={12} />
      <ShootingStar className="absolute right-[10%] top-[58%] w-32" delay={9} repeatDelay={15} />
    </div>
  )
}

const CONSTELLATION = [
  [12, 92],
  [58, 58],
  [98, 76],
  [152, 20],
]

export function HeroOrnament() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.svg
        className="absolute -right-24 -top-28 h-[24rem] w-[24rem] max-[640px]:hidden"
        viewBox="0 0 400 400"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="200" cy="200" r="160" stroke="rgba(245,182,64,0.3)" strokeWidth="1" strokeDasharray="4 9" />
        <circle cx="200" cy="200" r="118" stroke="rgba(136,215,239,0.24)" strokeWidth="1" />
        <circle cx="200" cy="40" r="5" fill="#f5b640" opacity="0.9" />
        <circle cx="318" cy="200" r="3.5" fill="#88d7ef" opacity="0.85" />
        <circle cx="200" cy="318" r="2.5" fill="#cfe4ff" opacity="0.7" />
      </motion.svg>

      <svg
        className="absolute bottom-[10%] left-[3%] h-28 w-44 opacity-70 max-[900px]:hidden"
        viewBox="0 0 176 112"
        fill="none"
      >
        <path d="M12 92 58 58l40 18 54-56" stroke="rgba(191,217,255,0.3)" strokeWidth="1" />
        {CONSTELLATION.map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="2.6" fill="#cfe4ff">
            <animate
              attributeName="opacity"
              values="0.35;1;0.35"
              dur={`${2.6 + index * 0.7}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>

      <svg
        className="absolute left-[7%] top-[14%] h-20 w-20 opacity-50 max-[900px]:hidden"
        viewBox="0 0 80 80"
        fill="none"
        stroke="rgba(245,182,64,0.5)"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <path d="M14 8v12M8 14h12" />
        <path d="M62 46v10M57 51h10" opacity="0.7" />
        <path d="M34 64v8M30 68h8" opacity="0.5" />
      </svg>
    </div>
  )
}

export function HeadingFlourish({ center = false }) {
  return (
    <svg
      className={`mt-[0.6rem] block h-[10px] w-[132px] ${center ? 'mx-auto' : ''}`}
      viewBox="0 0 132 10"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M2 7C22 2 40 9 62 5s46-3 68 1"
        stroke="var(--accent-gold)"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.9 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
      />
    </svg>
  )
}
