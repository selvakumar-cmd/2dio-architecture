import { useState, useCallback } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { WorksGallery } from './components/WorksGallery'
import { ServicesAndReviews } from './components/ServicesAndReviews'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import { ConsultationFlow } from './components/ConsultationFlow'
import { StudioEthos } from './components/StudioEthos'
import { Footer } from './components/Footer'

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [prefilledProject, setPrefilledProject] = useState(null)
  const [prefilledPackage, setPrefilledPackage] = useState(null)

  const scrollToSection = useCallback((selector) => {
    const el = document.querySelector(selector)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleDiscussSimilar = useCallback(
    (project) => {
      setPrefilledPackage(null)
      setPrefilledProject(project)
      setSelectedProject(null)
      setTimeout(() => {
        scrollToSection('#consultation')
      }, 150)
    },
    [scrollToSection]
  )

  const handleSelectPackage = useCallback(
    (pkg) => {
      setPrefilledProject(null)
      setPrefilledPackage(pkg)
      setTimeout(() => {
        scrollToSection('#consultation')
      }, 100)
    },
    [scrollToSection]
  )

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#18181B]">
      <Header onStartBrief={() => scrollToSection('#consultation')} />

      <main>
        <Hero
          onExploreWorks={() => scrollToSection('#works')}
          onBookConsultation={() => scrollToSection('#consultation')}
        />

        <WorksGallery onSelectProject={setSelectedProject} />

        <ServicesAndReviews onSelectPackage={handleSelectPackage} />

        <ConsultationFlow
          prefilledProject={prefilledProject}
          prefilledPackage={prefilledPackage}
          onClearPrefill={() => {
            setPrefilledProject(null)
            setPrefilledPackage(null)
          }}
        />

        <StudioEthos />
      </main>

      <Footer onStartBrief={() => scrollToSection('#consultation')} />

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussSimilar={handleDiscussSimilar}
      />
    </div>
  )
}
