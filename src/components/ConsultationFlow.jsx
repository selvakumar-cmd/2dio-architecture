import { useState, useEffect, useMemo } from 'react'
import {
  Home,
  Layers,
  Building2,
  Compass,
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  Download,
  Calendar,
  Clock,
  MapPin,
  Video,
  Footprints,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import {
  TYPOLOGY_OPTIONS,
  SERVICE_FOCUS_TAGS,
  BUDGET_BRACKETS,
  START_WINDOWS,
  CONSULTATION_TYPES,
  TIME_SLOTS,
  STUDIO_INFO,
} from '../data/projects'

const ICON_MAP = {
  Home,
  Layers,
  Building2,
  Compass,
}

const REGION_SUGGESTIONS = [
  'LS1 • Leeds, West Yorkshire',
  'E2 • Shoreditch, London',
  'M20 • Didsbury, Manchester',
  'LU1 • Luton, Home Counties',
  'BA1 • Bath & Cotswolds',
]

function getUpcomingWeekdays(count = 5) {
  const days = []
  const cursor = new Date()
  cursor.setDate(cursor.getDate() + 1)
  while (days.length < count) {
    const dayOfWeek = cursor.getDay()
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const iso = cursor.toISOString().split('T')[0]
      const label = cursor.toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      })
      days.push({ iso, label })
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

export function ConsultationFlow({ prefilledProject, prefilledPackage, onClearPrefill }) {
  const upcomingDates = useMemo(() => getUpcomingWeekdays(5), [])

  const [currentStep, setCurrentStep] = useState(1)
  const [submittedRef, setSubmittedRef] = useState(null)
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    typology: 'New Build Residential',
    services: ['Planning Permission', 'Building Regulations'],
    referenceLabel: '',
    location: '',
    floorArea: 275,
    budget: '£400k–£1M',
    startWindow: 'Spring / Q2',
    consultationType: '15-Min Discovery Call',
    preferredDate: upcomingDates[0]?.iso || '',
    preferredTime: TIME_SLOTS[1],
    name: '',
    email: '',
    phone: '',
    notes: '',
  })

  // Pre-fill when triggered from Case Study Drawer
  useEffect(() => {
    if (!prefilledProject) return
    setFormData((prev) => ({
      ...prev,
      typology: prefilledProject.consultationTypology,
      referenceLabel: `${prefilledProject.title} (${prefilledProject.recommendedService})`,
      location: prev.location || prefilledProject.region,
    }))
    setSubmittedRef(null)
    setCurrentStep(1)
    setErrors({})
  }, [prefilledProject])

  // Pre-fill when triggered from Services & Fee Guide
  useEffect(() => {
    if (!prefilledPackage) return
    setFormData((prev) => ({
      ...prev,
      typology: prefilledPackage.typologyMapping,
      services: prev.services.includes(prefilledPackage.serviceFocus)
        ? prev.services
        : [prefilledPackage.serviceFocus, ...prev.services],
      referenceLabel: `${prefilledPackage.title} Package (From ${prefilledPackage.priceFrom})`,
    }))
    setSubmittedRef(null)
    setCurrentStep(1)
    setErrors({})
  }, [prefilledPackage])

  const formattedArea = formData.floorArea >= 1000 ? '1,000+ m²' : `${formData.floorArea} m²`

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const toggleService = (serviceTag) => {
    setFormData((prev) => {
      const exists = prev.services.includes(serviceTag)
      const nextServices = exists
        ? prev.services.filter((item) => item !== serviceTag)
        : [...prev.services, serviceTag]
      return {
        ...prev,
        services: nextServices.length > 0 ? nextServices : [serviceTag],
      }
    })
  }

  const validateStep2 = () => {
    const nextErrors = {}
    if (!formData.location.trim()) {
      nextErrors.location = 'Please enter a UK postcode, town, or borough.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const validateStep3 = () => {
    const nextErrors = {}
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred date.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleGoToStep = (targetStep) => {
    if (submittedRef) return
    if (targetStep === 3 && currentStep === 2 && !validateStep2()) return
    if (targetStep <= currentStep || targetStep === 2) {
      setCurrentStep(targetStep)
    } else if (targetStep === 3 && formData.location.trim()) {
      setCurrentStep(3)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateStep3()) return
    const randomCode = Math.floor(1000 + Math.random() * 9000)
    setSubmittedRef(`2DIO-2026-${randomCode}`)
  }

  const formatDateDisplay = (iso) => {
    if (!iso) return 'Flexible'
    const parsed = new Date(`${iso}T00:00:00`)
    if (Number.isNaN(parsed.getTime())) return iso
    return parsed.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const buildBriefText = (refCode = submittedRef || 'DRAFT') => {
    const lines = [
      '2DIO ARCHITECTURE — CLIENT PROJECT BRIEF',
      '========================================',
      `Reference:          ${refCode}`,
      `Client Name:        ${formData.name || 'Not specified'}`,
      `Client Email:       ${formData.email || 'Not specified'}`,
      formData.phone ? `Telephone:          ${formData.phone}` : null,
      '',
      'PROJECT PARAMETERS',
      '------------------',
      `Typology:           ${formData.typology}`,
      `Service Scope:      ${formData.services.join(', ')}`,
      formData.referenceLabel ? `Selected Ref:       ${formData.referenceLabel}` : null,
      `UK Location:        ${formData.location || 'Not specified'}`,
      `Approx. Floor Area: ${formattedArea}`,
      `Target Budget:      ${formData.budget}`,
      `Target Start:       ${formData.startWindow}`,
      '',
      'CONSULTATION PREFERENCE',
      '-----------------------',
      `Format:             ${formData.consultationType}`,
      `Preferred Date:     ${formatDateDisplay(formData.preferredDate)}`,
      `Preferred Time:     ${formData.preferredTime}`,
      formData.notes ? `\nNotes:\n${formData.notes}` : null,
      '',
      `Studio Contact: ${STUDIO_INFO.email} | ${STUDIO_INFO.phoneDisplay} | ${STUDIO_INFO.domain}`,
    ]
    return lines.filter((line) => line !== null).join('\n')
  }

  const handleCopyBrief = async () => {
    const text = buildBriefText()
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const handleDownloadBrief = () => {
    const text = buildBriefText()
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `2Dio-Project-Brief-${submittedRef || 'Summary'}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleReset = () => {
    setSubmittedRef(null)
    setCurrentStep(1)
    setErrors({})
    if (onClearPrefill) onClearPrefill()
    setFormData((prev) => ({
      ...prev,
      referenceLabel: '',
      name: '',
      email: '',
      phone: '',
      notes: '',
    }))
  }

  const stepMeta = [
    { num: 1, label: 'Typology & Services' },
    { num: 2, label: 'Scope, Location & Timeline' },
    { num: 3, label: 'Consultation & Summary' },
  ]

  return (
    <section id="consultation" className="border-b border-[#E4E2DC] bg-[#EFECE5]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Intro */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#9A5B3A] uppercase">
              03 / Interactive Consultation Flow
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-normal tracking-[-0.02em] text-[#18181B] sm:text-4xl">
              Shape your project brief in three steps.
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#52525B] sm:text-sm">
            Configure your typology, planning scope, UK location, and budget to receive an instant
            brief summary and book a free consultation with a 24-hour response guarantee.
          </p>
        </div>

        {/* Main Interactive Builder Frame */}
        <div className="mt-10 border border-[#E4E2DC] bg-[#F7F6F2] shadow-[0_14px_45px_rgba(24,24,27,0.05)]">
          {/* Step Progress Bar */}
          <div className="grid grid-cols-1 divide-y divide-[#E4E2DC] border-b border-[#E4E2DC] bg-white/85 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stepMeta.map((step) => {
              const isCurrent = !submittedRef && currentStep === step.num
              const isCompleted = submittedRef !== null || currentStep > step.num
              return (
                <button
                  key={step.num}
                  type="button"
                  disabled={Boolean(submittedRef)}
                  onClick={() => handleGoToStep(step.num)}
                  className={`flex items-center justify-between px-5 py-4 text-left transition-colors sm:px-6 ${
                    isCurrent
                      ? 'bg-[#F7F6F2] border-b-2 border-b-[#9A5B3A] sm:border-b-0 sm:shadow-[inset_0_-2px_0_#9A5B3A]'
                      : isCompleted
                      ? 'hover:bg-[#F7F6F2]/70 cursor-pointer'
                      : 'opacity-60 cursor-default'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center border font-mono text-[11px] font-medium transition-colors ${
                        isCurrent
                          ? 'border-[#9A5B3A] bg-[#9A5B3A] text-white'
                          : isCompleted
                          ? 'border-[#18181B] bg-[#18181B] text-[#F7F6F2]'
                          : 'border-[#E4E2DC] bg-white text-[#71717A]'
                      }`}
                    >
                      {isCompleted ? <Check className="h-3.5 w-3.5" /> : `0${step.num}`}
                    </span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                        Step 0{step.num}
                      </p>
                      <p className="text-xs font-medium text-[#18181B] sm:text-sm">{step.label}</p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Prefill Notice Banner */}
          {formData.referenceLabel && !submittedRef && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E2DC] bg-[#9A5B3A]/10 px-5 py-3 sm:px-8">
              <div className="flex items-center gap-2 text-xs text-[#18181B]">
                <Sparkles className="h-3.5 w-3.5 text-[#9A5B3A]" />
                <span>
                  Pre-filled from <strong>{formData.referenceLabel}</strong> — typology set to{' '}
                  <strong>{formData.typology}</strong>.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  updateField('referenceLabel', '')
                  if (onClearPrefill) onClearPrefill()
                }}
                className="font-mono text-[10px] tracking-[0.14em] text-[#9A5B3A] uppercase underline underline-offset-4 hover:text-[#7E482C] cursor-pointer"
              >
                Clear Reference
              </button>
            </div>
          )}

          {/* Body Content */}
          <div className="p-6 sm:p-8 lg:p-10">
            {/* CONFIRMATION STATE */}
            {submittedRef ? (
              <div className="animate-fade-slide-up">
                <div className="flex flex-col gap-6 border border-[#9A5B3A]/40 bg-white p-6 sm:p-8 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-xl">
                    <div className="inline-flex items-center gap-2 border border-[#9A5B3A]/30 bg-[#9A5B3A]/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.16em] text-[#9A5B3A] uppercase">
                      <Check className="h-3.5 w-3.5" />
                      <span>Consultation Request Confirmed</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-normal tracking-[-0.02em] text-[#18181B] sm:text-3xl">
                      Thank you, {formData.name}. Your brief is logged.
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                      A senior consultant at 2Dio Architecture will respond within 24 hours for
                      your provisional{' '}
                      <strong className="font-medium text-[#18181B]">
                        {formData.consultationType}
                      </strong>{' '}
                      on{' '}
                      <strong className="font-medium text-[#18181B]">
                        {formatDateDisplay(formData.preferredDate)} at {formData.preferredTime}
                      </strong>
                      . Summary prepared for{' '}
                      <span className="underline decoration-[#E4E2DC] underline-offset-4">
                        {formData.email}
                      </span>
                      .
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-2 border border-[#18181B] bg-[#18181B] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F7F6F2] uppercase transition-colors hover:bg-[#9A5B3A] hover:border-[#9A5B3A] cursor-pointer"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Brief Copied' : 'Copy Brief'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadBrief}
                        className="inline-flex items-center gap-2 border border-[#E4E2DC] bg-[#F7F6F2] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-[#18181B] uppercase transition-colors hover:border-[#18181B] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5 text-[#9A5B3A]" />
                        <span>Download Brief (.txt)</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-[11px] tracking-[0.12em] text-[#71717A] uppercase transition-colors hover:text-[#18181B] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Start New Brief</span>
                      </button>
                    </div>
                  </div>

                  {/* Confirmation Dossier Summary */}
                  <div className="w-full shrink-0 border border-[#E4E2DC] bg-[#F7F6F2] p-5 lg:w-96">
                    <div className="flex items-center justify-between border-b border-[#E4E2DC] pb-3">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#71717A] uppercase">
                        Brief Reference
                      </span>
                      <span className="font-mono text-xs font-medium text-[#9A5B3A]">
                        {submittedRef}
                      </span>
                    </div>

                    <dl className="mt-4 space-y-2.5 text-xs">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#71717A]">Typology</dt>
                        <dd className="text-right font-medium text-[#18181B]">
                          {formData.typology}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#71717A]">Services</dt>
                        <dd className="text-right font-medium text-[#18181B]">
                          {formData.services.join(', ')}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#71717A]">UK Location</dt>
                        <dd className="text-right font-medium text-[#18181B]">
                          {formData.location}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#71717A]">Approx. Area</dt>
                        <dd className="text-right font-medium text-[#18181B]">{formattedArea}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#71717A]">Target Budget</dt>
                        <dd className="text-right font-medium text-[#18181B]">{formData.budget}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#71717A]">Start Window</dt>
                        <dd className="text-right font-medium text-[#18181B]">
                          {formData.startWindow}
                        </dd>
                      </div>
                      {formData.referenceLabel && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#71717A]">Reference</dt>
                          <dd className="text-right font-medium text-[#9A5B3A]">
                            {formData.referenceLabel}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* STEP 1: PROJECT TYPOLOGY & SERVICE FOCUS */}
                {currentStep === 1 && (
                  <div className="animate-fade-slide-up">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h3 className="font-display text-xl font-normal text-[#18181B] sm:text-2xl">
                          Select your primary project typology &amp; required services
                        </h3>
                        <p className="mt-1 text-xs text-[#52525B] sm:text-sm">
                          Choose the commission type and highlight the planning or design deliverables
                          you need.
                        </p>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#71717A] uppercase">
                        1 of 3 • Classification
                      </span>
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {TYPOLOGY_OPTIONS.map((option) => {
                        const IconComponent = ICON_MAP[option.icon] || Home
                        const selected = formData.typology === option.id
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => updateField('typology', option.id)}
                            className={`group relative flex flex-col justify-between border p-5 text-left transition-all duration-200 cursor-pointer ${
                              selected
                                ? 'border-[#9A5B3A] bg-white shadow-[0_8px_28px_rgba(154,91,58,0.1)]'
                                : 'border-[#E4E2DC] bg-white/65 hover:border-[#18181B]/40 hover:bg-white'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span
                                  className={`inline-flex h-10 w-10 items-center justify-center border transition-colors ${
                                    selected
                                      ? 'border-[#9A5B3A] bg-[#9A5B3A] text-white'
                                      : 'border-[#E4E2DC] bg-[#F7F6F2] text-[#18181B] group-hover:border-[#18181B]/30'
                                  }`}
                                >
                                  <IconComponent className="h-4 w-4" />
                                </span>

                                <span
                                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                                    selected
                                      ? 'border-[#9A5B3A] bg-[#9A5B3A] text-white'
                                      : 'border-[#E4E2DC] bg-transparent'
                                  }`}
                                >
                                  {selected && <Check className="h-3 w-3" />}
                                </span>
                              </div>

                              <h4 className="mt-5 font-display text-base font-medium text-[#18181B]">
                                {option.title}
                              </h4>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                                {option.subtitle}
                              </p>
                            </div>

                            <p className="mt-6 border-t border-[#E4E2DC] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#71717A] uppercase">
                              {option.stageHint}
                            </p>
                          </button>
                        )
                      })}
                    </div>

                    {/* Multi-Select 2Dio Service Focus Pills */}
                    <div className="mt-7 border border-[#E4E2DC] bg-white/80 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#18181B] uppercase">
                          Deliverables Needed (Select one or more)
                        </span>
                        <span className="font-mono text-[10px] text-[#9A5B3A]">
                          Includes complimentary 3D visual with Planning submissions
                        </span>
                      </div>
                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {SERVICE_FOCUS_TAGS.map((tag) => {
                          const active = formData.services.includes(tag)
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleService(tag)}
                              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                                active
                                  ? 'border-[#18181B] bg-[#18181B] text-[#F7F6F2]'
                                  : 'border-[#E4E2DC] bg-[#F7F6F2] text-[#52525B] hover:border-[#18181B]/40'
                              }`}
                            >
                              {active && <Check className="h-3 w-3 text-[#9A5B3A]" />}
                              <span>{tag}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="mt-8 flex justify-end border-t border-[#E4E2DC] pt-6">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="inline-flex items-center gap-2 bg-[#18181B] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#F7F6F2] uppercase transition-colors hover:bg-[#9A5B3A] cursor-pointer"
                      >
                        <span>Continue to Scope &amp; Location</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: SCOPE, LOCATION & TIMELINE */}
                {currentStep === 2 && (
                  <div className="animate-fade-slide-up">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h3 className="font-display text-xl font-normal text-[#18181B] sm:text-2xl">
                          Site location, scale &amp; investment parameters
                        </h3>
                        <p className="mt-1 text-xs text-[#52525B] sm:text-sm">
                          We service Leeds, London, Luton, Manchester, and local authorities across the
                          entire UK.
                        </p>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#71717A] uppercase">
                        2 of 3 • Project Scope
                      </span>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
                      {/* Left Column: Location & Floor Area */}
                      <div className="space-y-7">
                        {/* UK Postcode / Region */}
                        <div>
                          <label
                            htmlFor="uk-location"
                            className="flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase"
                          >
                            <MapPin className="h-3.5 w-3.5 text-[#9A5B3A]" />
                            <span>UK Postcode or Region</span>
                          </label>
                          <input
                            id="uk-location"
                            type="text"
                            value={formData.location}
                            onChange={(e) => updateField('location', e.target.value)}
                            placeholder="e.g., LS1 / Leeds, or E2 / London"
                            className={`mt-2.5 w-full border bg-white px-4 py-3 text-sm text-[#18181B] placeholder:text-[#71717A]/70 focus:outline-none transition-colors ${
                              errors.location
                                ? 'border-red-600 focus:border-red-600'
                                : 'border-[#E4E2DC] focus:border-[#9A5B3A]'
                            }`}
                          />
                          {errors.location && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.location}</p>
                          )}

                          {/* Quick Location Chips */}
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {REGION_SUGGESTIONS.map((region) => (
                              <button
                                key={region}
                                type="button"
                                onClick={() => updateField('location', region)}
                                className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] transition-colors cursor-pointer ${
                                  formData.location === region
                                    ? 'border-[#9A5B3A] bg-[#9A5B3A]/10 text-[#9A5B3A]'
                                    : 'border-[#E4E2DC] bg-white/75 text-[#52525B] hover:border-[#18181B]/40'
                                }`}
                              >
                                {region}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Approximate Floor Area Slider */}
                        <div className="border border-[#E4E2DC] bg-white p-5">
                          <div className="flex items-baseline justify-between">
                            <label
                              htmlFor="floor-area-slider"
                              className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase"
                            >
                              Approximate Floor Area
                            </label>
                            <span className="font-display text-2xl font-medium tracking-tight text-[#9A5B3A]">
                              {formattedArea}
                            </span>
                          </div>

                          <div className="mt-5">
                            <input
                              id="floor-area-slider"
                              type="range"
                              min={50}
                              max={1000}
                              step={25}
                              value={formData.floorArea}
                              onChange={(e) => updateField('floorArea', Number(e.target.value))}
                              className="arch-slider"
                            />
                            <div className="mt-2.5 flex justify-between font-mono text-[10px] text-[#71717A]">
                              <span>50 m²</span>
                              <span>250 m²</span>
                              <span>500 m²</span>
                              <span>750 m²</span>
                              <span>1,000+ m²</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Budget Bracket & Start Window */}
                      <div className="space-y-7">
                        <div>
                          <span className="block font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase">
                            Target Construction Budget
                          </span>
                          <div className="mt-2.5 grid grid-cols-2 gap-3">
                            {BUDGET_BRACKETS.map((bracket) => {
                              const active = formData.budget === bracket
                              return (
                                <button
                                  key={bracket}
                                  type="button"
                                  onClick={() => updateField('budget', bracket)}
                                  className={`flex items-center justify-between border px-4 py-3.5 text-left text-xs font-medium transition-all cursor-pointer sm:text-sm ${
                                    active
                                      ? 'border-[#9A5B3A] bg-white text-[#18181B] shadow-sm ring-1 ring-[#9A5B3A]/30'
                                      : 'border-[#E4E2DC] bg-white/65 text-[#52525B] hover:border-[#18181B]/40 hover:bg-white'
                                  }`}
                                >
                                  <span>{bracket}</span>
                                  {active && <Check className="h-3.5 w-3.5 text-[#9A5B3A]" />}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div>
                          <span className="block font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase">
                            Target Start Window
                          </span>
                          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {START_WINDOWS.map((windowOpt) => {
                              const active = formData.startWindow === windowOpt
                              return (
                                <button
                                  key={windowOpt}
                                  type="button"
                                  onClick={() => updateField('startWindow', windowOpt)}
                                  className={`flex items-center justify-between border px-4 py-3 text-left text-xs font-medium transition-all cursor-pointer ${
                                    active
                                      ? 'border-[#18181B] bg-[#18181B] text-[#F7F6F2]'
                                      : 'border-[#E4E2DC] bg-white/65 text-[#52525B] hover:border-[#18181B]/40 hover:bg-white'
                                  }`}
                                >
                                  <span>{windowOpt}</span>
                                  {active && <Check className="h-3.5 w-3.5 text-[#9A5B3A]" />}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer Controls */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E2DC] pt-6">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="inline-flex items-center gap-2 border border-[#E4E2DC] bg-white px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#18181B] uppercase transition-colors hover:border-[#18181B] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (validateStep2()) setCurrentStep(3)
                        }}
                        className="inline-flex items-center gap-2 bg-[#18181B] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#F7F6F2] uppercase transition-colors hover:bg-[#9A5B3A] cursor-pointer"
                      >
                        <span>Review Brief &amp; Book</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: CONSULTATION BOOKING & SUMMARY */}
                {currentStep === 3 && (
                  <form onSubmit={handleSubmit} noValidate className="animate-fade-slide-up">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h3 className="font-display text-xl font-normal text-[#18181B] sm:text-2xl">
                          Review your Project Brief Summary &amp; book your consultation
                        </h3>
                        <p className="mt-1 text-xs text-[#52525B] sm:text-sm">
                          Confirm your consultation format and time slot—we respond to all enquiries
                          within 24 hours.
                        </p>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#71717A] uppercase">
                        3 of 3 • Summary &amp; Booking
                      </span>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                      {/* Auto-Generated Project Brief Summary Card */}
                      <div className="lg:col-span-5">
                        <div className="border border-[#18181B]/15 bg-white p-6">
                          <div className="flex items-center justify-between border-b border-[#E4E2DC] pb-4">
                            <div>
                              <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A5B3A] uppercase">
                                Project Brief Summary
                              </p>
                              <h4 className="mt-1 font-display text-lg font-medium text-[#18181B]">
                                {formData.typology}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() => setCurrentStep(2)}
                              className="font-mono text-[10px] tracking-[0.16em] text-[#52525B] uppercase underline underline-offset-4 hover:text-[#18181B] cursor-pointer"
                            >
                              Edit Scope
                            </button>
                          </div>

                          <dl className="mt-5 space-y-3.5 text-xs">
                            <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC]/60 pb-2.5">
                              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                                Deliverables
                              </dt>
                              <dd className="text-right font-medium text-[#18181B]">
                                {formData.services.join(', ')}
                              </dd>
                            </div>

                            <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC]/60 pb-2.5">
                              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                                UK Location
                              </dt>
                              <dd className="text-right font-medium text-[#18181B]">
                                {formData.location}
                              </dd>
                            </div>

                            <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC]/60 pb-2.5">
                              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                                Floor Area
                              </dt>
                              <dd className="text-right font-medium text-[#18181B]">
                                {formattedArea}
                              </dd>
                            </div>

                            <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC]/60 pb-2.5">
                              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                                Budget Bracket
                              </dt>
                              <dd className="text-right font-medium text-[#18181B]">
                                {formData.budget}
                              </dd>
                            </div>

                            <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC]/60 pb-2.5">
                              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                                Start Window
                              </dt>
                              <dd className="text-right font-medium text-[#18181B]">
                                {formData.startWindow}
                              </dd>
                            </div>

                            {formData.referenceLabel && (
                              <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DC]/60 pb-2.5">
                                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                                  Reference
                                </dt>
                                <dd className="text-right font-medium text-[#9A5B3A]">
                                  {formData.referenceLabel}
                                </dd>
                              </div>
                            )}

                            <div className="flex items-start justify-between gap-4 pt-1">
                              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                                Session Format
                              </dt>
                              <dd className="text-right font-medium text-[#9A5B3A]">
                                {formData.consultationType}
                              </dd>
                            </div>
                          </dl>

                          <div className="mt-5 border-t border-[#E4E2DC] pt-4 text-[11px] leading-relaxed text-[#71717A]">
                            Need urgent advice? Call us directly on{' '}
                            <a
                              href={STUDIO_INFO.phoneHref}
                              className="font-mono font-medium text-[#18181B] underline"
                            >
                              {STUDIO_INFO.phoneDisplay}
                            </a>
                            .
                          </div>
                        </div>
                      </div>

                      {/* Consultation Type, Date/Time & Contact Form */}
                      <div className="space-y-6 lg:col-span-7">
                        <div>
                          <span className="block font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase">
                            Preferred Consultation Format
                          </span>
                          <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {CONSULTATION_TYPES.map((type) => {
                              const active = formData.consultationType === type.id
                              const Icon = type.id.includes('Discovery') ? Video : Footprints
                              return (
                                <button
                                  key={type.id}
                                  type="button"
                                  onClick={() => updateField('consultationType', type.id)}
                                  className={`flex flex-col justify-between border p-4 text-left transition-all cursor-pointer ${
                                    active
                                      ? 'border-[#9A5B3A] bg-white shadow-sm ring-1 ring-[#9A5B3A]/25'
                                      : 'border-[#E4E2DC] bg-white/65 hover:border-[#18181B]/40 hover:bg-white'
                                  }`}
                                >
                                  <div>
                                    <div className="flex items-center justify-between gap-2">
                                      <Icon
                                        className={`h-4 w-4 ${
                                          active ? 'text-[#9A5B3A]' : 'text-[#52525B]'
                                        }`}
                                      />
                                      <span className="font-mono text-[9px] tracking-[0.14em] text-[#71717A] uppercase">
                                        {type.badge}
                                      </span>
                                    </div>
                                    <p className="mt-3 text-sm font-medium text-[#18181B]">
                                      {type.title}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                                      {type.description}
                                    </p>
                                  </div>
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        {/* Date & Time Slot */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="preferred-date"
                              className="flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase"
                            >
                              <Calendar className="h-3.5 w-3.5 text-[#9A5B3A]" />
                              <span>Preferred Date</span>
                            </label>
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {upcomingDates.slice(0, 3).map((day) => (
                                <button
                                  key={day.iso}
                                  type="button"
                                  onClick={() => updateField('preferredDate', day.iso)}
                                  className={`border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                    formData.preferredDate === day.iso
                                      ? 'border-[#18181B] bg-[#18181B] text-[#F7F6F2]'
                                      : 'border-[#E4E2DC] bg-white text-[#52525B] hover:border-[#18181B]/40'
                                  }`}
                                >
                                  {day.label}
                                </button>
                              ))}
                            </div>
                            <input
                              id="preferred-date"
                              type="date"
                              value={formData.preferredDate}
                              onChange={(e) => updateField('preferredDate', e.target.value)}
                              className={`mt-2 w-full border bg-white px-3.5 py-2 text-xs text-[#18181B] focus:outline-none ${
                                errors.preferredDate
                                  ? 'border-red-600'
                                  : 'border-[#E4E2DC] focus:border-[#9A5B3A]'
                              }`}
                            />
                            {errors.preferredDate && (
                              <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
                            )}
                          </div>

                          <div>
                            <span className="flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase">
                              <Clock className="h-3.5 w-3.5 text-[#9A5B3A]" />
                              <span>Preferred Time (UK)</span>
                            </span>
                            <div className="mt-2.5 grid grid-cols-2 gap-2">
                              {TIME_SLOTS.map((slot) => {
                                const active = formData.preferredTime === slot
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => updateField('preferredTime', slot)}
                                    className={`border px-3 py-2.5 font-mono text-xs transition-colors cursor-pointer ${
                                      active
                                        ? 'border-[#9A5B3A] bg-[#9A5B3A] text-white'
                                        : 'border-[#E4E2DC] bg-white text-[#52525B] hover:border-[#18181B]/40'
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Name, Email & Phone */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div>
                            <label
                              htmlFor="client-name"
                              className="block font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase"
                            >
                              Your Name
                            </label>
                            <input
                              id="client-name"
                              type="text"
                              value={formData.name}
                              onChange={(e) => updateField('name', e.target.value)}
                              placeholder="e.g., Eleanor Vance"
                              className={`mt-2 w-full border bg-white px-3.5 py-3 text-sm text-[#18181B] placeholder:text-[#71717A]/70 focus:outline-none ${
                                errors.name
                                  ? 'border-red-600 focus:border-red-600'
                                  : 'border-[#E4E2DC] focus:border-[#9A5B3A]'
                              }`}
                            />
                            {errors.name && (
                              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="client-email"
                              className="block font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase"
                            >
                              Email Address
                            </label>
                            <input
                              id="client-email"
                              type="email"
                              value={formData.email}
                              onChange={(e) => updateField('email', e.target.value)}
                              placeholder="eleanor@example.co.uk"
                              className={`mt-2 w-full border bg-white px-3.5 py-3 text-sm text-[#18181B] placeholder:text-[#71717A]/70 focus:outline-none ${
                                errors.email
                                  ? 'border-red-600 focus:border-red-600'
                                  : 'border-[#E4E2DC] focus:border-[#9A5B3A]'
                              }`}
                            />
                            {errors.email && (
                              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="client-phone"
                              className="block font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase"
                            >
                              Phone (Optional)
                            </label>
                            <input
                              id="client-phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => updateField('phone', e.target.value)}
                              placeholder="07xxx xxxxxx"
                              className="mt-2 w-full border border-[#E4E2DC] bg-white px-3.5 py-3 text-sm text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#9A5B3A] focus:outline-none"
                            />
                          </div>
                        </div>

                        {/* Optional Notes */}
                        <div>
                          <label
                            htmlFor="client-notes"
                            className="block font-mono text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase"
                          >
                            Site Context or Planning Questions (Optional)
                          </label>
                          <textarea
                            id="client-notes"
                            rows={2}
                            value={formData.notes}
                            onChange={(e) => updateField('notes', e.target.value)}
                            placeholder="Listed building status, HMO licensing, permitted development query, or spatial goals..."
                            className="mt-2 w-full resize-none border border-[#E4E2DC] bg-white px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#9A5B3A] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Footer Submit Bar */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E2DC] pt-6">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="inline-flex items-center gap-2 border border-[#E4E2DC] bg-white px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#18181B] uppercase transition-colors hover:border-[#18181B] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 bg-[#9A5B3A] px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E482C] cursor-pointer"
                      >
                        <span>Confirm Consultation &amp; Generate Brief</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
