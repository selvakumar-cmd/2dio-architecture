import { useState, useMemo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects'
import { ArchImage } from './ArchImage'

export function WorksGallery({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const categoryCounts = useMemo(() => {
    const counts = { All: PROJECTS.length }
    for (const cat of PROJECT_CATEGORIES.slice(1)) {
      counts[cat] = PROJECTS.filter((p) => p.category === cat).length
    }
    return counts
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  return (
    <section id="works" className="border-b border-[#DEDAD0] bg-[#F6F4EF] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header + Underline Filter Tabs */}
        <div className="flex flex-col gap-8 border-b border-[#DEDAD0] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-medium tracking-[0.26em] text-[#8E5434] uppercase">
              Selected Works
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-light tracking-[-0.015em] text-[#141413] sm:text-5xl">
              Built &amp; consented work <em className="italic">across the UK.</em>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-6"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#141413] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#8E5434]'
                      : 'text-[#7B7973] hover:text-[#141413]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1.5 text-[10px] opacity-65">({categoryCounts[category]})</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Borderless Architectural Gallery Grid (Zero Overlays on Photography) */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <article key={project.id} className="group animate-fade-slide-up">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex w-full flex-col text-left focus:outline-none cursor-pointer"
              >
                {/* Pure Photograph */}
                <div className="relative overflow-hidden bg-[#EDEAE2]">
                  <ArchImage
                    src={project.coverImage}
                    alt={`${project.title} — ${project.region}`}
                    containerClassName="aspect-[4/3] w-full"
                    className="transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
                  />
                </div>

                {/* Editorial Typographic Caption Below Photograph */}
                <div className="mt-4 border-b border-[#DEDAD0] pb-5">
                  <div className="flex items-center justify-between text-[10px] tracking-[0.18em] text-[#7B7973] uppercase">
                    <span>
                      0{idx + 1} · {project.location}
                    </span>
                    <span>
                      {project.year} · {project.floorArea}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-3">
                    <h3 className="font-editorial text-2xl font-normal tracking-[-0.01em] text-[#141413] transition-colors duration-300 group-hover:text-[#8E5434]">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7B7973] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8E5434]" />
                  </div>

                  <p className="mt-1.5 text-[11px] tracking-[0.1em] text-[#8E5434] uppercase">
                    {project.recommendedService}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
