import { ArrowDownRight, ArrowRight, Phone, Sparkles } from 'lucide-react'
import { HERO_SHOWCASE, STUDIO_INFO } from '../data/projects'
import { ArchImage } from './ArchImage'

export function Hero({ onExploreWorks, onBookConsultation }) {
  return (
    <section id="top" className="border-b border-[#E4E2DC] bg-[#F7F6F2]">
      <div className="mx-auto max-w-[1380px] px-5 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12 lg:px-12 lg:pt-18 lg:pb-14">
        {/* Concept Pill Tag + Nationwide Tagline */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 border border-[#E4E2DC] bg-white/85 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#52525B] uppercase">
            <Sparkles className="h-3 w-3 text-[#9A5B3A]" />
            <span>Interactive Concept Draft — Prepared for Irfan Khan • 2Dio Architecture</span>
          </div>

          <span className="font-mono text-[10px] tracking-[0.2em] text-[#9A5B3A] uppercase">
            Planning Made Simple • {STUDIO_INFO.domain}
          </span>
        </div>

        {/* Editorial Headline & Subheadline Grid */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl font-normal leading-[1.05] tracking-[-0.028em] text-[#18181B] sm:text-5xl lg:text-[64px]">
              Space shaped by light, material, and quiet precision.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-1.5">
            <p className="text-sm leading-relaxed text-[#52525B] sm:text-[15px]">
              Planning made simple across the UK—contemporary residential, commercial, and
              change-of-use architecture from 2D/3D measured survey to Building Control &amp;
              handover.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreWorks}
                className="inline-flex items-center gap-2 border border-[#18181B] bg-[#18181B] px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F7F6F2] uppercase transition-all duration-200 hover:bg-[#27272A] cursor-pointer"
              >
                <span>Explore Selected Works</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center gap-2 border border-[#9A5B3A] bg-transparent px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#9A5B3A] uppercase transition-all duration-200 hover:bg-[#9A5B3A] hover:text-white cursor-pointer"
              >
                <span>Free Consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-[#52525B]">
              <Phone className="h-3.5 w-3.5 text-[#9A5B3A]" />
              <span>Speak directly with our team:</span>
              <a
                href={STUDIO_INFO.phoneHref}
                className="font-mono font-medium text-[#18181B] underline decoration-[#E4E2DC] underline-offset-4 hover:text-[#9A5B3A]"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Architectural Showcase + Metrics Strip */}
      <div className="mx-auto max-w-[1440px] px-0 sm:px-6 lg:px-10 pb-10 sm:pb-14">
        <div className="relative border-y sm:border border-[#E4E2DC] bg-[#EAE7E0]">
          <ArchImage
            src={HERO_SHOWCASE.image}
            alt={HERO_SHOWCASE.alt}
            priority
            containerClassName="aspect-[16/10] sm:aspect-[16/8] lg:aspect-[21/9] w-full"
          />

          {/* Minimalist Caption Bar */}
          <div className="grid grid-cols-1 divide-y divide-[#E4E2DC] border-t border-[#E4E2DC] bg-[#F7F6F2]/95 px-5 py-3.5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-7">
            <div className="py-1.5 sm:py-0 sm:pr-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#71717A] uppercase">
                Project Type
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#18181B] sm:text-sm">
                {HERO_SHOWCASE.title} — {HERO_SHOWCASE.projectType}
              </p>
            </div>

            <div className="py-1.5 sm:px-6 sm:py-0">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#71717A] uppercase">
                Coverage
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#18181B] sm:text-sm">
                {HERO_SHOWCASE.location}
              </p>
            </div>

            <div className="py-1.5 sm:pl-6 sm:py-0">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#71717A] uppercase">
                Track Record
              </p>
              <p className="mt-0.5 flex items-center gap-2 text-xs font-medium text-[#9A5B3A] sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9A5B3A]" />
                <span>{HERO_SHOWCASE.ribaStage}</span>
              </p>
            </div>
          </div>

          {/* 4-Column Executive Credentials Strip */}
          <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E2DC] border-t border-[#E4E2DC] bg-white sm:grid-cols-4 sm:divide-y-0">
            {STUDIO_INFO.stats.map((stat) => (
              <div key={stat.label} className="px-5 py-4 sm:px-7 sm:py-5">
                <p className="font-display text-2xl font-medium tracking-tight text-[#18181B] sm:text-[28px]">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#52525B] uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
