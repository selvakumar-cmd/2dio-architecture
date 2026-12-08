import { useState, useMemo } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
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
    <section id="works" className="border-b border-[#E4E2DC] bg-[#F7F6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col gap-6 border-b border-[#E4E2DC] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#9A5B3A] uppercase">
              01 / Selected Works
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-normal tracking-[-0.02em] text-[#18181B] sm:text-4xl">
              Planning, extensions &amp; bespoke builds across the UK.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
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
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-[#18181B] bg-[#18181B] text-[#F7F6F2]'
                      : 'border-[#E4E2DC] bg-white/75 text-[#52525B] hover:border-[#18181B]/40 hover:text-[#18181B]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-[#F7F6F2]/75' : 'text-[#71717A]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3-Column Desktop Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="group flex flex-col border border-[#E4E2DC] bg-white/65 transition-all duration-300 hover:border-[#18181B]/40 hover:bg-white hover:shadow-[0_14px_34px_rgba(24,24,27,0.06)] animate-fade-slide-up"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex h-full flex-col text-left focus:outline-none cursor-pointer"
              >
                {/* Image with Hover Zoom */}
                <div className="relative overflow-hidden border-b border-[#E4E2DC]">
                  <ArchImage
                    src={project.coverImage}
                    alt={`${project.title} — ${project.region}`}
                    containerClassName="aspect-[4/3] w-full"
                    className="group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />

                  {/* Top-left Location Badge */}
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 border border-[#E4E2DC]/90 bg-[#F7F6F2]/92 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#18181B] uppercase backdrop-blur-sm">
                    <MapPin className="h-2.5 w-2.5 text-[#9A5B3A]" />
                    {project.location}
                  </span>

                  {/* Top-right Category Pill */}
                  <span className="absolute top-3.5 right-3.5 bg-[#18181B]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#F7F6F2] uppercase backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Card Metadata */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#9A5B3A] uppercase">
                      <span>0{idx + 1} / {project.recommendedService}</span>
                    </div>

                    <div className="mt-2 flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-[#18181B] transition-colors group-hover:text-[#9A5B3A]">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9A5B3A]" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52525B]">
                      {project.brief}
                    </p>
                  </div>

                  {/* Specs Strip: Year & Floor Area */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#E4E2DC] pt-3.5 font-mono text-[11px] tracking-[0.12em] text-[#52525B] uppercase">
                    <span>{project.year}</span>
                    <span className="font-medium text-[#18181B]">{project.floorArea}</span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
