import { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { STUDIO_INFO } from '../data/projects'
import { BrandMark } from './BrandMark'

const NAV_LINKS = [
  { label: 'Works', href: '#works' },
  { label: 'Services & Fees', href: '#services' },
  { label: 'Consultation', href: '#consultation' },
  { label: 'Process', href: '#ethos' },
  { label: 'Contact', href: '#contact' },
]

export function Header({ onStartBrief }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
          ? 'bg-[#F6F4EF]/95 backdrop-blur-md border-[#DEDAD0]'
          : 'bg-[#F6F4EF]/85 backdrop-blur-sm border-[#DEDAD0]/70'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-4 sm:px-10 lg:px-14">
        {/* Left: Monogram & Editorial Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus:outline-none"
        >
          <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-500 group-hover:scale-105" />
          <div className="flex items-baseline gap-2.5">
            <span className="text-[13px] font-medium tracking-[0.26em] text-[#141413] uppercase">
              2DIO ARCHITECTURE
            </span>
            <span className="hidden md:inline-block text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">
              / UK
            </span>
          </div>
        </a>

        {/* Center: Clean Editorial Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative whitespace-nowrap py-1 text-[11px] font-normal tracking-[0.18em] text-[#575652] uppercase transition-colors duration-200 hover:text-[#141413] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#8E5434] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Quiet Telephone & Bespoke CTA */}
        <div className="flex shrink-0 items-center gap-5">
          <a
            href={STUDIO_INFO.phoneHref}
            className="hidden xl:inline-block whitespace-nowrap text-[11px] tracking-[0.14em] text-[#575652] transition-colors hover:text-[#141413]"
          >
            {STUDIO_INFO.phoneDisplay}
          </a>

          <button
            type="button"
            onClick={onStartBrief}
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap border border-[#141413] bg-[#141413] px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#F6F4EF] uppercase transition-all duration-300 hover:bg-[#8E5434] hover:border-[#8E5434] cursor-pointer"
          >
            <span>Start Project Brief</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center p-1.5 text-[#141413] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DEDAD0] bg-[#F6F4EF] px-6 py-6 lg:hidden animate-fade-slide-up">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="border-b border-[#DEDAD0]/70 pb-3 text-xs tracking-[0.2em] text-[#141413] uppercase"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-2">
              <a
                href={STUDIO_INFO.phoneHref}
                className="text-xs tracking-[0.14em] text-[#575652]"
              >
                Direct Line — {STUDIO_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  onStartBrief()
                }}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#141413] px-4 py-3 text-xs font-medium tracking-[0.18em] text-[#F6F4EF] uppercase cursor-pointer"
              >
                <span>Start Project Brief</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
