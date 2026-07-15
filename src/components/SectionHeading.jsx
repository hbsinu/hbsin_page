import { HeadingFlourish } from './Decorations'

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  fullWidth = false,
}) {
  const widthClass = fullWidth ? 'w-full max-w-none' : 'max-w-[66ch]'

  return (
    <div
      className={`${widthClass} ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`.trim()}
    >
      {eyebrow ? (
        <p className="m-0 uppercase tracking-[0.09em] text-[0.77rem] text-[#99b5d6] font-bold">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-[0.35rem] mb-0 text-[clamp(1.45rem,3.8vw,2.45rem)] leading-[1.18] font-display whitespace-pre-line">
        {title}
      </h2>
      <HeadingFlourish center={align === 'center'} />
      {description ? (
        <p className="mt-[0.6rem] mb-0 text-[#bed0e7] whitespace-pre-line">{description}</p>
      ) : null}
    </div>
  )
}

export default SectionHeading
