function FooterSection({ content }) {
  return (
    <footer className="mt-[1.3rem] py-[0.85rem] px-[0.3rem] flex justify-between items-center gap-[0.8rem] flex-wrap text-[#aabed4] max-[640px]:flex-col max-[640px]:items-start">
      <small>{content.copyright}</small>
      <nav className="flex gap-[0.8rem]" aria-label="Social links">
        {content.links.map((link) => (
          <a key={link.id} href={link.href} className="text-[#c4d9ee] no-underline text-[0.9rem]">
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  )
}

export default FooterSection
