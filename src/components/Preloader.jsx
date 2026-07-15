function Preloader() {
  return (
    <div 
      className="min-h-[100svh] grid place-content-center gap-[0.85rem] p-4 bg-[radial-gradient(circle_at_30%_25%,rgba(69,136,201,0.24),transparent_36%),radial-gradient(circle_at_78%_22%,rgba(245,182,64,0.17),transparent_30%),linear-gradient(180deg,#091426_0%,#0b1528_100%)]" 
      role="status" 
      aria-live="polite" 
      aria-label="Loading page"
    >
      <div 
        className="w-[66px] h-[66px] rounded-full border border-[rgba(144,181,221,0.36)] grid place-items-center shadow-[0_0_0_10px_rgba(50,88,132,0.15)]" 
        aria-hidden="true"
      >
        <span 
          className="w-[34px] h-[34px] rounded-full border-[3px] border-[rgba(190,216,246,0.3)] border-t-accent-gold animate-[spin_0.8s_linear_infinite]" 
        />
      </div>
      <p className="m-0 text-[#c7d9ee] text-[0.9rem] tracking-[0.05em] uppercase">
        Loading portfolio experience...
      </p>
    </div>
  )
}

export default Preloader