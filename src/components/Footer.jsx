import { ArrowUpRight } from 'lucide-react'
import { STUDIO_INFO } from '../data/projects'
import { BrandMark } from './BrandMark'

export function Footer({ onStartBrief }) {
  return (
    <footer id="contact" className="bg-[#141413] text-[#F6F4EF]">
      <div className="mx-auto max-w-[1400px] px-6 py-20 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-14 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark dark className="h-9 w-9 shrink-0" />
              <span className="text-[13px] font-medium tracking-[0.26em] uppercase">
                {STUDIO_INFO.name}
              </span>
            </div>
            <p className="mt-5 max-w-sm text-xs font-light leading-[1.8] text-[#F6F4EF]/68 sm:text-[13px]">
              Planning Made Simple — Nationwide UK architectural consultancy delivering measured
              surveys, Planning Permission, Building Regulations, Change of Use, and bespoke
              interior architecture.
            </p>
            <button
              type="button"
              onClick={onStartBrief}
              className="mt-7 inline-flex items-center gap-2 border border-[#F6F4EF]/30 px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F6F4EF] uppercase transition-colors hover:border-[#8E5434] hover:bg-[#8E5434] cursor-pointer"
            >
              <span>Start Project Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-4">
            <p className="text-[10px] tracking-[0.24em] text-[#8E5434] uppercase">
              Enquiries · 24h Response
            </p>
            <div className="mt-5 space-y-3 text-xs font-light text-[#F6F4EF]/85 sm:text-[13px]">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="block transition-colors hover:text-[#8E5434]"
              >
                {STUDIO_INFO.email}
              </a>

              <a
                href={`mailto:${STUDIO_INFO.principalEmail}`}
                className="block transition-colors hover:text-[#8E5434]"
              >
                {STUDIO_INFO.principalEmail}{' '}
                <span className="text-[#F6F4EF]/45">— {STUDIO_INFO.principalName}</span>
              </a>

              <a
                href={STUDIO_INFO.phoneHref}
                className="block pt-1 transition-colors hover:text-[#8E5434]"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>

              <p className="pt-2 leading-relaxed text-[#F6F4EF]/60">
                {STUDIO_INFO.coverageLine}
              </p>
            </div>
          </div>

          {/* Credentials */}
          <div className="lg:col-span-3">
            <p className="text-[10px] tracking-[0.24em] text-[#8E5434] uppercase">
              Practice &amp; Domain
            </p>
            <div className="mt-5 space-y-2.5 text-xs font-light text-[#F6F4EF]/70">
              <p className="font-normal text-[#F6F4EF]">
                Nationwide Architectural Consultancy
              </p>
              <p>95%+ Council Approval Rate · 25+ Years Experience · RIBA Stage 0–6</p>
              <a
                href={`https://${STUDIO_INFO.domain}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block pt-2 text-[11px] tracking-[0.14em] text-[#F6F4EF]/65 uppercase underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#8E5434]"
              >
                {STUDIO_INFO.domain}
              </a>
            </div>
          </div>
        </div>

        {/* Minimalist Footer Bottom */}
        <div className="mt-8 flex flex-col gap-3 text-[11px] font-light text-[#F6F4EF]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.legalName}. Interactive concept portfolio.
          </p>
          <p className="tracking-[0.06em] text-[#F6F4EF]/65">
            Interactive Concept Prototype · Crafted by Selva Web Studio
          </p>
        </div>
      </div>
    </footer>
  )
}
