import { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { STUDIO_INFO } from '../data/projects'
import { BrandMark } from './BrandMark'

const NAV_LINKS = [
  { label: 'Selected Works', href: '#works' },
  { label: 'Services & Fees', href: '#services' },
  { label: 'Consultation Flow', href: '#consultation' },
  { label: 'Studio Ethos', href: '#ethos' },
  { label: 'Contact', href: '#contact' },
]

export function Header({ onStartBrief }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#F7F6F2]/95 backdrop-blur-md border-[#E4E2DC] shadow-[0_1px_16px_rgba(24,24,27,0.05)]'
          : 'bg-[#F7F6F2]/88 backdrop-blur-sm border-[#E4E2DC]/80'
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Left: Brand Mark + Wordmark + Nationwide Badge */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus:outline-none"
        >
          <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display text-sm font-semibold tracking-[0.2em] text-[#18181B] uppercase sm:text-[15px]">
            {STUDIO_INFO.name}
          </span>
          <span className="hidden sm:inline-flex items-center border border-[#E4E2DC] bg-white/80 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.15em] text-[#52525B] uppercase">
            {STUDIO_INFO.coverageBadge}
          </span>
        </a>

        {/* Center: Smooth-scroll Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-4 2xl:gap-7 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="whitespace-nowrap text-[11px] font-medium tracking-[0.13em] text-[#52525B] uppercase transition-colors duration-200 hover:text-[#18181B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Direct Phone + Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={STUDIO_INFO.phoneHref}
            className="hidden 2xl:inline-flex items-center gap-1.5 whitespace-nowrap border border-[#E4E2DC] bg-white/75 px-3 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[#18181B] transition-colors hover:border-[#9A5B3A] hover:text-[#9A5B3A]"
          >
            <Phone className="h-3 w-3 text-[#9A5B3A]" />
            <span>{STUDIO_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onStartBrief}
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap bg-[#18181B] px-4 py-2.5 text-xs font-medium tracking-[0.13em] text-[#F7F6F2] uppercase transition-all duration-200 hover:bg-[#9A5B3A] cursor-pointer"
          >
            <span>Start Project Brief</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center border border-[#E4E2DC] bg-white/80 p-2 text-[#18181B] transition-colors hover:bg-white xl:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E4E2DC] bg-[#F7F6F2] px-5 py-5 xl:hidden animate-fade-slide-up">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="border-b border-[#E4E2DC]/60 pb-2.5 text-xs font-medium tracking-[0.16em] text-[#18181B] uppercase"
              >
                {link.label}
              </a>
            ))}
            <a
              href={STUDIO_INFO.phoneHref}
              className="mt-1 inline-flex items-center justify-center gap-2 border border-[#E4E2DC] bg-white px-4 py-2.5 font-mono text-xs text-[#18181B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#9A5B3A]" />
              <span>Call {STUDIO_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onStartBrief()
              }}
              className="inline-flex w-full items-center justify-center gap-2 bg-[#18181B] px-4 py-3 text-xs font-medium tracking-[0.14em] text-[#F7F6F2] uppercase transition-colors hover:bg-[#9A5B3A] cursor-pointer"
            >
              <span>Start Project Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
