import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { HERO_SHOWCASE, STUDIO_INFO } from '../data/projects'
import { ArchImage } from './ArchImage'

export function Hero({ onExploreWorks, onBookConsultation }) {
  return (
    <section id="top" className="border-b border-[#DEDAD0] bg-[#F6F4EF]">
      <div className="mx-auto max-w-[1400px] px-6 pt-10 pb-12 sm:px-10 sm:pt-14 sm:pb-14 lg:px-14 lg:pt-18 lg:pb-16">
        {/* Hairline Studio Index Rule */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#DEDAD0] pb-4 text-[10px] tracking-[0.22em] text-[#7B7973] uppercase">
          <span>Interactive Concept Draft — Prepared for Irfan Khan</span>
          <span className="text-[#8E5434]">Leeds HQ · London · Nationwide UK</span>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-8">
            <h1 className="font-editorial text-[44px] font-light leading-[1.03] tracking-[-0.02em] text-[#141413] sm:text-6xl lg:text-[74px]">
              Space shaped by <em className="font-normal italic text-[#8E5434]">light</em>, material,
              and <em className="font-normal italic">quiet precision.</em>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-[14px] font-light leading-[1.7] text-[#575652]">
              Planning made simple across the United Kingdom—bespoke residential, commercial, and
              change-of-use architecture from 2D/3D measured survey through Building Control and
              site supervision.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onExploreWorks}
                className="inline-flex items-center gap-2.5 bg-[#141413] px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#F6F4EF] uppercase transition-colors duration-300 hover:bg-[#8E5434] cursor-pointer"
              >
                <span>Explore Selected Works</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={onBookConsultation}
                className="group inline-flex items-center gap-2 border-b border-[#141413] pb-1 text-[11px] font-medium tracking-[0.18em] text-[#141413] uppercase transition-colors hover:border-[#8E5434] hover:text-[#8E5434] cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unencumbered Full-Bleed Architectural Photograph */}
      <div className="mx-auto max-w-[1440px] px-0 sm:px-6 lg:px-10 pb-12 sm:pb-16">
        <div className="bg-[#EDEAE2]">
          <ArchImage
            src={HERO_SHOWCASE.image}
            alt={HERO_SHOWCASE.alt}
            priority
            containerClassName="aspect-[16/10] sm:aspect-[16/8] lg:aspect-[21/9] w-full"
          />

          {/* Quiet Typographic Caption Bar */}
          <div className="grid grid-cols-1 gap-4 border-t border-[#DEDAD0] bg-[#F6F4EF] px-6 py-5 sm:grid-cols-3 sm:gap-8 sm:px-8">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-[#7B7973] uppercase">Commission</p>
              <p className="mt-1 font-editorial text-lg text-[#141413]">
                {HERO_SHOWCASE.title}
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.22em] text-[#7B7973] uppercase">Footprint</p>
              <p className="mt-1 text-xs font-normal tracking-[0.04em] text-[#575652]">
                {HERO_SHOWCASE.location}
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.22em] text-[#7B7973] uppercase">Proven Record</p>
              <p className="mt-1 text-xs font-medium tracking-[0.06em] text-[#8E5434]">
                {HERO_SHOWCASE.ribaStage}
              </p>
            </div>
          </div>

          {/* Understated 4-Column Practice Credentials Ledger */}
          <div className="grid grid-cols-2 border-y border-[#DEDAD0] bg-[#F6F4EF] sm:grid-cols-4">
            {STUDIO_INFO.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`px-6 py-6 sm:px-8 ${
                  idx % 2 === 1 ? 'border-l border-[#DEDAD0]' : ''
                } ${idx >= 2 ? 'border-t border-[#DEDAD0] sm:border-t-0 sm:border-l' : ''}`}
              >
                <p className="font-editorial text-3xl font-normal tracking-tight text-[#141413] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[10px] tracking-[0.16em] text-[#7B7973] uppercase">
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
