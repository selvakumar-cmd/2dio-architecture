import { Mail, MapPin, Phone, ArrowUpRight, Globe } from 'lucide-react'
import { STUDIO_INFO } from '../data/projects'
import { BrandMark } from './BrandMark'

export function Footer({ onStartBrief }) {
  return (
    <footer id="contact" className="bg-[#18181B] text-[#F7F6F2]">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <BrandMark dark className="h-9 w-9 shrink-0" />
              <span className="font-display text-sm font-semibold tracking-[0.22em] uppercase">
                {STUDIO_INFO.name}
              </span>
              <span className="border border-white/20 px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-[#F7F6F2]/75 uppercase">
                {STUDIO_INFO.coverageBadge}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#F7F6F2]/70 sm:text-sm">
              Planning Made Simple — Nationwide architectural consultants covering measured surveys,
              Planning Permission, Building Regulations, Change of Use, and Interior Design across
              the UK.
            </p>
            <button
              type="button"
              onClick={onStartBrief}
              className="mt-6 inline-flex items-center gap-2 border border-[#9A5B3A] bg-[#9A5B3A] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E482C] cursor-pointer"
            >
              <span>Start Project Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Contact Details (Official 2Dio Architecture Details) */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A5B3A] uppercase">
              Studio Contact • 24h Response
            </p>
            <div className="mt-4 space-y-3 text-xs text-[#F7F6F2]/85 sm:text-sm">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#9A5B3A]"
              >
                <Mail className="h-4 w-4 text-[#9A5B3A]" />
                <span>{STUDIO_INFO.email}</span>
              </a>

              <a
                href={`mailto:${STUDIO_INFO.principalEmail}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#9A5B3A]"
              >
                <Mail className="h-4 w-4 text-[#9A5B3A]" />
                <span>
                  {STUDIO_INFO.principalEmail}{' '}
                  <span className="text-[#F7F6F2]/55">({STUDIO_INFO.principalName})</span>
                </span>
              </a>

              <a
                href={STUDIO_INFO.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[#9A5B3A]"
              >
                <Phone className="h-4 w-4 text-[#9A5B3A]" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>

              <div className="flex items-start gap-2.5 text-[#F7F6F2]/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5B3A]" />
                <span>{STUDIO_INFO.coverageLine}</span>
              </div>
            </div>
          </div>

          {/* Practice & Accreditation */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A5B3A] uppercase">
              Practice &amp; Credentials
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#F7F6F2]/75">
              <p className="font-medium text-[#F7F6F2]">
                Nationwide Architectural &amp; Planning Consultancy
              </p>
              <p>95%+ Council Approval Rate • 25+ Years Experience • RIBA Stage 0–6 Support</p>
              <a
                href={`https://${STUDIO_INFO.domain}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] text-[#F7F6F2]/65 transition-colors hover:text-[#9A5B3A]"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{STUDIO_INFO.domain}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Prototype Credit */}
        <div className="mt-8 flex flex-col gap-3 text-[11px] text-[#F7F6F2]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.legalName}. Concept portfolio prototype.
          </p>
          <p className="font-mono tracking-[0.08em] text-[#F7F6F2]/70">
            Interactive Concept Prototype • Crafted by Selva Web Studio
          </p>
        </div>
      </div>
    </footer>
  )
}
