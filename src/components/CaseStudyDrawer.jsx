import { useEffect, useState } from 'react'
import {
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Calendar,
  Layers,
  CheckCircle2,
} from 'lucide-react'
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
        className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-Over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[#E4E2DC] bg-[#F7F6F2] shadow-2xl animate-drawer-enter">
        {/* Top Drawer Bar */}
        <div className="flex items-center justify-between border-b border-[#E4E2DC] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#9A5B3A] uppercase">
              Case Study Dossier
            </span>
            <span className="text-[#E4E2DC]">•</span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#52525B] uppercase">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            aria-label="Close case study drawer"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#E4E2DC] bg-white text-[#18181B] transition-colors hover:border-[#18181B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {/* Header Metadata */}
          <div>
            <div className="inline-flex items-center gap-1.5 border border-[#9A5B3A]/30 bg-[#9A5B3A]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.15em] text-[#9A5B3A] uppercase">
              <CheckCircle2 className="h-3 w-3" />
              <span>{project.recommendedService}</span>
            </div>

            <h2
              id="case-study-title"
              className="mt-3 font-display text-2xl font-normal tracking-[-0.02em] text-[#18181B] sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs tracking-[0.08em] text-[#52525B] uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#9A5B3A]" />
              <span>{project.region}</span>
            </p>
          </div>

          {/* High-Res Gallery Preview */}
          <div className="mt-6">
            <div className="relative border border-[#E4E2DC] bg-[#EAE7E0]">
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
                    className="absolute top-1/2 left-3 -translate-y-1/2 border border-[#E4E2DC] bg-[#F7F6F2]/90 p-2 text-[#18181B] transition hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project photograph"
                    onClick={() =>
                      setActiveImageIdx((idx) => (idx + 1) % project.gallery.length)
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 border border-[#E4E2DC] bg-[#F7F6F2]/90 p-2 text-[#18181B] transition hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + Thumbnails */}
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#52525B] italic">{activePhoto.caption}</p>

              <div className="flex items-center gap-2">
                {project.gallery.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`h-11 w-16 overflow-hidden border transition-all cursor-pointer ${
                      idx === activeImageIdx
                        ? 'border-[#9A5B3A] ring-1 ring-[#9A5B3A]'
                        : 'border-[#E4E2DC] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={img.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Key Specs Grid */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-y border-[#E4E2DC] py-5 sm:grid-cols-4">
            <div>
              <p className="flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                <Maximize2 className="h-3 w-3 text-[#9A5B3A]" />
                Floor Area
              </p>
              <p className="mt-1 text-sm font-medium text-[#18181B]">{project.floorArea}</p>
            </div>
            <div>
              <p className="flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                <Layers className="h-3 w-3 text-[#9A5B3A]" />
                Site Area
              </p>
              <p className="mt-1 text-sm font-medium text-[#18181B]">{project.siteArea}</p>
            </div>
            <div>
              <p className="flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                <Calendar className="h-3 w-3 text-[#9A5B3A]" />
                Year
              </p>
              <p className="mt-1 text-sm font-medium text-[#18181B]">{project.year}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                Approval Status
              </p>
              <p className="mt-1 text-xs font-medium text-[#9A5B3A]">{project.ribaStage}</p>
            </div>
          </div>

          {/* Architectural Brief */}
          <div className="mt-7">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#71717A] uppercase">
              Architectural Brief &amp; Delivery
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#18181B]/90 sm:text-[15px]">
              {project.brief}
            </p>
          </div>

          {/* Material Palette Tags */}
          <div className="mt-7">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#71717A] uppercase">
              Material Palette
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.materialPalette.map((material) => (
                <span
                  key={material}
                  className="border border-[#E4E2DC] bg-white px-3 py-1.5 text-xs font-medium text-[#18181B]"
                >
                  {material}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-[#E4E2DC] bg-white/95 px-6 py-4 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#18181B]">
                Planning a comparable {project.category.toLowerCase()} project?
              </p>
              <p className="text-[11px] text-[#52525B]">
                Pre-fills your consultation brief as {project.consultationTypology}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDiscussSimilar(project)}
              className="inline-flex items-center justify-center gap-2 bg-[#9A5B3A] px-5 py-3 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E482C] cursor-pointer"
            >
              <span>Discuss a Similar Project</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
