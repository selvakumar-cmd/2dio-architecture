import { ArrowRight, Check, Sparkles, Star } from 'lucide-react'
import { ALL_SERVICES, CLIENT_REVIEWS, FEE_PACKAGES } from '../data/projects'

export function ServicesAndReviews({ onSelectPackage }) {
  return (
    <section id="services" className="border-b border-[#E4E2DC] bg-white/75 py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Intro */}
        <div className="flex flex-col gap-6 border-b border-[#E4E2DC] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#9A5B3A] uppercase">
              02 / Services &amp; Transparent Fee Guide
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-normal tracking-[-0.02em] text-[#18181B] sm:text-4xl">
              From concept &amp; measured survey to council approval.
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 border border-[#9A5B3A]/35 bg-[#9A5B3A]/8 px-3.5 py-2 text-xs text-[#18181B]">
            <Sparkles className="h-3.5 w-3.5 text-[#9A5B3A]" />
            <span>
              All Planning submissions include a <strong>complimentary 3D interior visual</strong>.
            </span>
          </div>
        </div>

        {/* 3 Transparent Fee Ledger Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FEE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="group flex flex-col justify-between border border-[#E4E2DC] bg-[#F7F6F2] p-6 transition-all duration-300 hover:border-[#9A5B3A] hover:bg-white hover:shadow-[0_12px_32px_rgba(24,24,27,0.05)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A5B3A] uppercase">
                    {pkg.badge}
                  </span>
                  <span className="border border-[#E4E2DC] bg-white px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#52525B] uppercase">
                    Fixed Entry
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between border-b border-[#E4E2DC] pb-4">
                  <h3 className="font-display text-xl font-medium text-[#18181B]">{pkg.title}</h3>
                  <div className="text-right">
                    <span className="block font-mono text-[9px] tracking-[0.16em] text-[#71717A] uppercase">
                      Starting From
                    </span>
                    <span className="font-display text-2xl font-medium text-[#9A5B3A]">
                      {pkg.priceFrom}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#52525B] sm:text-[13px]">
                  {pkg.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs text-[#18181B]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A5B3A]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 border border-[#18181B] bg-white px-4 py-3 text-xs font-medium tracking-[0.14em] text-[#18181B] uppercase transition-colors group-hover:bg-[#18181B] group-hover:text-[#F7F6F2] cursor-pointer"
              >
                <span>Select in Project Brief</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Full 9-Service Capability Matrix */}
        <div className="mt-8 border border-[#E4E2DC] bg-[#F7F6F2]/70 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#71717A] uppercase">
              Complete Nationwide Scope:
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_SERVICES.map((srv) => (
                <span
                  key={srv}
                  className="border border-[#E4E2DC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#18181B]"
                >
                  {srv}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Client Testimonials (Google Reviews) */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5">
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#71717A] uppercase">
              Verified Client Feedback • Highly Reviewed on Google
            </p>
            <div className="flex items-center gap-1 text-[#9A5B3A]">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-3.5 w-3.5 fill-[#9A5B3A]" />
              ))}
              <span className="ml-1.5 font-mono text-[11px] font-medium text-[#18181B]">
                5.0 Client Rating
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CLIENT_REVIEWS.map((review) => (
              <blockquote
                key={review.author}
                className="flex flex-col justify-between border border-[#E4E2DC] bg-[#F7F6F2] p-6"
              >
                <p className="text-xs leading-relaxed text-[#18181B]/90 sm:text-[13px]">
                  “{review.quote}”
                </p>
                <footer className="mt-5 border-t border-[#E4E2DC] pt-3.5">
                  <p className="text-xs font-semibold text-[#18181B]">{review.author}</p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-[#9A5B3A] uppercase">
                    {review.context}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
