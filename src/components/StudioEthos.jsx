import { RIBA_PROCESS } from '../data/projects'

export function StudioEthos() {
  return (
    <section id="ethos" className="border-b border-[#DEDAD0] bg-[#F6F4EF] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Studio Ethos Header */}
        <div className="grid gap-8 border-b border-[#DEDAD0] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-[10px] font-medium tracking-[0.26em] text-[#8E5434] uppercase">
              Studio Ethos &amp; RIBA Process
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-light tracking-[-0.015em] text-[#141413] sm:text-5xl">
              With you all the way—<em className="italic">from first sketch to site handover.</em>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[14px] font-light leading-[1.75] text-[#575652]">
              With over 25 years of combined architectural experience, 2Dio Architecture pairs
              clients with a trusted UK network of planners, structural engineers, and builders—guiding
              projects calmly from initial survey through council consent, Building Control, and
              optional site supervision.
            </p>
          </div>
        </div>

        {/* 4-Column Horizontal RIBA Process Ledger */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#DEDAD0] border-b border-[#DEDAD0] md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {RIBA_PROCESS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between py-8 md:px-7 md:first:pl-0 md:last:pr-0"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-4xl font-light text-[#8E5434]">
                    {item.step}
                  </span>
                  <span className="text-[10px] tracking-[0.16em] text-[#7B7973] uppercase">
                    {item.stages}
                  </span>
                </div>

                <h3 className="mt-6 font-editorial text-2xl font-normal text-[#141413]">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs font-light leading-[1.7] text-[#575652] sm:text-[13px]">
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
