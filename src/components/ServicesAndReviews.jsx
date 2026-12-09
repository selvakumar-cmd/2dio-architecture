import { ArrowRight } from 'lucide-react'
import { ALL_SERVICES, CLIENT_REVIEWS, FEE_PACKAGES } from '../data/projects'

export function ServicesAndReviews({ onSelectPackage }) {
  return (
    <section id="services" className="border-b border-[#DEDAD0] bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="grid gap-8 border-b border-[#DEDAD0] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[10px] font-medium tracking-[0.26em] text-[#8E5434] uppercase">
              Services &amp; Fee Schedule
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-light tracking-[-0.015em] text-[#141413] sm:text-5xl">
              Transparent consultancy <em className="italic">from survey to sign-off.</em>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[14px] font-light leading-[1.7] text-[#575652]">
              Fixed-fee transparency without hidden surprises. Every residential planning
              submission includes a complimentary 3D interior visual for one room.
            </p>
          </div>
        </div>

        {/* Architectural Fee Ledger (Editorial Rows instead of SaaS Boxes) */}
        <div className="divide-y divide-[#DEDAD0] border-b border-[#DEDAD0]">
          {FEE_PACKAGES.map((pkg, idx) => (
            <div
              key={pkg.id}
              className="group grid grid-cols-1 gap-8 py-10 transition-colors lg:grid-cols-12 lg:items-start lg:gap-10"
            >
              {/* Index & Title */}
              <div className="lg:col-span-4">
                <span className="text-[10px] tracking-[0.22em] text-[#7B7973] uppercase">
                  0{idx + 1} · {pkg.badge}
                </span>
                <h3 className="mt-2 font-editorial text-3xl font-normal text-[#141413]">
                  {pkg.title}
                </h3>
                <p className="mt-2 text-xs font-light leading-relaxed text-[#575652] sm:text-[13px]">
                  {pkg.description}
                </p>
              </div>

              {/* Scope Checklist */}
              <div className="lg:col-span-5">
                <p className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">
                  Included Deliverables
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#141413]/85"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8E5434]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fee & Configure Link */}
              <div className="flex flex-row items-baseline justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:text-right">
                <div>
                  <span className="block text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">
                    Starting From
                  </span>
                  <span className="mt-1 block font-editorial text-3xl font-normal text-[#141413] sm:text-4xl">
                    {pkg.priceFrom}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className="inline-flex items-center gap-2 border-b border-[#141413] pb-1 text-[11px] font-medium tracking-[0.18em] text-[#141413] uppercase transition-colors hover:border-[#8E5434] hover:text-[#8E5434] cursor-pointer"
                >
                  <span>Configure Brief</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Practice Capabilities Index */}
        <div className="mt-10 flex flex-col gap-3 border-b border-[#DEDAD0] pb-10 lg:flex-row lg:items-baseline lg:justify-between">
          <span className="shrink-0 text-[10px] tracking-[0.22em] text-[#7B7973] uppercase">
            Full Scope of Work
          </span>
          <p className="text-xs leading-loose tracking-[0.04em] text-[#575652] lg:text-right">
            {ALL_SERVICES.join('   ·   ')}
          </p>
        </div>

        {/* Editorial Client Reviews */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8">
            <p className="text-[10px] font-medium tracking-[0.26em] text-[#8E5434] uppercase">
              Client Testimonials
            </p>
            <span className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">
              5.0 / 5.0 — Verified Google Reviews
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {CLIENT_REVIEWS.map((review) => (
              <blockquote key={review.author} className="flex flex-col justify-between">
                <p className="font-editorial text-xl font-normal italic leading-[1.5] text-[#141413]">
                  “{review.quote}”
                </p>
                <footer className="mt-6 border-t border-[#DEDAD0] pt-4">
                  <p className="text-xs font-medium tracking-[0.06em] text-[#141413]">
                    {review.author}
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.16em] text-[#7B7973] uppercase">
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
