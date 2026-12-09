import { useEffect, useState } from 'react'
import { X, ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { ArchImage } from './ArchImage'

export function CaseStudyDrawer({ project, onClose, onDiscussSimilar }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0)

  useEffect(() => {
    setActiveImageIdx(0)
  }, [project])

  useEffect(() => {
    if (!project) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((idx) => (idx + 1) % project.gallery.length)
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx((idx) => (idx - 1 + project.gallery.length) % project.gallery.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const activePhoto = project.gallery[activeImageIdx] || project.gallery[0]

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#141413]/50 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-Over Dossier */}
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[#DEDAD0] bg-[#F6F4EF] shadow-2xl animate-drawer-enter">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#DEDAD0] px-6 py-5 sm:px-10">
          <div className="flex items-center gap-3 text-[10px] tracking-[0.22em] uppercase">
            <span className="text-[#8E5434]">Project Dossier</span>
            <span className="text-[#CFCAC0]">/</span>
            <span className="text-[#7B7973]">{project.category}</span>
          </div>

          <button
            type="button"
            aria-label="Close case study drawer"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#DEDAD0] bg-white/80 text-[#141413] transition-colors hover:border-[#141413] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-[#8E5434] uppercase">
              {project.recommendedService}
            </p>
            <h2
              id="case-study-title"
              className="mt-2 font-editorial text-3xl font-light tracking-[-0.015em] text-[#141413] sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-2 flex items-center gap-1.5 text-xs tracking-[0.1em] text-[#575652] uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#8E5434]" />
              <span>{project.region}</span>
            </p>
          </div>

          {/* High-Res Gallery Preview */}
          <div className="mt-7">
            <div className="relative bg-[#EDEAE2]">
              <ArchImage
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.caption}
                priority
                containerClassName="aspect-[16/10] w-full"
              />

              {project.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project photograph"
                    onClick={() =>
                      setActiveImageIdx(
                        (idx) => (idx - 1 + project.gallery.length) % project.gallery.length
                      )
                    }
                    className="absolute top-1/2 left-4 -translate-y-1/2 border border-[#DEDAD0] bg-[#F6F4EF]/92 p-2.5 text-[#141413] transition hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project photograph"
                    onClick={() =>
                      setActiveImageIdx((idx) => (idx + 1) % project.gallery.length)
                    }
                    className="absolute top-1/2 right-4 -translate-y-1/2 border border-[#DEDAD0] bg-[#F6F4EF]/92 p-2.5 text-[#141413] transition hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-editorial text-sm italic text-[#575652]">{activePhoto.caption}</p>

              <div className="flex items-center gap-2">
                {project.gallery.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`h-11 w-16 overflow-hidden border transition-all cursor-pointer ${
                      idx === activeImageIdx
                        ? 'border-[#141413] opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-90'
                    }`}
                  >
                    <img src={img.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Architectural Specs Ledger */}
          <div className="mt-9 grid grid-cols-2 gap-6 border-y border-[#DEDAD0] py-6 sm:grid-cols-4">
            <div>
              <p className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">Floor Area</p>
              <p className="mt-1.5 font-editorial text-xl text-[#141413]">{project.floorArea}</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">Site Area</p>
              <p className="mt-1.5 font-editorial text-xl text-[#141413]">{project.siteArea}</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">Year</p>
              <p className="mt-1.5 font-editorial text-xl text-[#141413]">{project.year}</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">Status</p>
              <p className="mt-1.5 text-xs font-medium leading-snug text-[#8E5434]">
                {project.ribaStage}
              </p>
            </div>
          </div>

          {/* Architectural Brief */}
          <div className="mt-8">
            <h3 className="text-[10px] font-medium tracking-[0.22em] text-[#7B7973] uppercase">
              Architectural Brief &amp; Delivery
            </h3>
            <p className="mt-3 text-[15px] font-light leading-[1.75] text-[#141413]/90">
              {project.brief}
            </p>
          </div>

          {/* Material Palette */}
          <div className="mt-8">
            <h3 className="text-[10px] font-medium tracking-[0.22em] text-[#7B7973] uppercase">
              Material Palette
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.materialPalette.map((material) => (
                <span
                  key={material}
                  className="border border-[#DEDAD0] bg-white/70 px-3.5 py-1.5 text-xs text-[#141413]"
                >
                  {material}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-[#DEDAD0] bg-white/90 px-6 py-5 sm:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#141413]">
                Planning a comparable {project.category.toLowerCase()} commission?
              </p>
              <p className="mt-0.5 text-[11px] text-[#7B7973]">
                Pre-fills your project brief as {project.consultationTypology}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDiscussSimilar(project)}
              className="inline-flex items-center justify-center gap-2.5 bg-[#141413] px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#F6F4EF] uppercase transition-colors hover:bg-[#8E5434] cursor-pointer"
            >
              <span>Discuss Similar Project</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
