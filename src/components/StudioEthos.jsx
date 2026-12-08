import { RIBA_PROCESS } from '../data/projects'

export function StudioEthos() {
  return (
    <section id="ethos" className="border-b border-[#E4E2DC] bg-[#F7F6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Studio Ethos Header */}
        <div className="grid gap-8 border-b border-[#E4E2DC] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#9A5B3A] uppercase">
              04 / Studio Ethos &amp; RIBA Process
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-normal tracking-[-0.02em] text-[#18181B] sm:text-4xl">
              With you all the way—from first sketch to site supervision.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-[#52525B] sm:text-[15px]">
              With over 25 years of combined architectural experience, 2Dio connects clients with a
              vetted UK network of planners, structural engineers, and builders—guiding projects
              through council approvals (95%+ pass rate), Building Control, and optional on-site
              supervision.
            </p>
          </div>
        </div>

        {/* 4-Column Horizontal RIBA Process Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#E4E2DC] border border-[#E4E2DC] bg-white/70 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {RIBA_PROCESS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-white sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#9A5B3A]">
                    {item.step}.
                  </span>
                  <span className="border border-[#E4E2DC] bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#52525B] uppercase">
                    {item.stages}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-medium tracking-[-0.01em] text-[#18181B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#52525B] sm:text-[13px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
