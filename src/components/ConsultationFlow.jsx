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
  RotateCcw,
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
  'LS1 · Leeds, West Yorkshire',
  'E2 · Shoreditch, London',
  'M20 · Didsbury, Manchester',
  'LU1 · Luton, Home Counties',
  'BA1 · Bath & Cotswolds',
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

  useEffect(() => {
    if (!prefilledPackage) return
    setFormData((prev) => ({
      ...prev,
      typology: prefilledPackage.typologyMapping,
      services: prev.services.includes(prefilledPackage.serviceFocus)
        ? prev.services
        : [prefilledPackage.serviceFocus, ...prev.services],
      referenceLabel: `${prefilledPackage.title} (${prefilledPackage.priceFrom})`,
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
      nextErrors.location = 'Please specify a UK postcode, town, or borough.'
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
      nextErrors.preferredDate = 'Please select a preferred date.'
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
      `Deliverables:       ${formData.services.join(', ')}`,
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
    { num: 1, roman: 'I', label: 'Commission & Scope' },
    { num: 2, roman: 'II', label: 'Site & Investment' },
    { num: 3, roman: 'III', label: 'Dossier & Appointment' },
  ]

  return (
    <section id="consultation" className="border-b border-[#DEDAD0] bg-[#EDEAE2]/55 py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Intro */}
        <div className="grid gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[10px] font-medium tracking-[0.26em] text-[#8E5434] uppercase">
              Client Consultation Flow
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-light tracking-[-0.015em] text-[#141413] sm:text-5xl">
              Prepare your architectural <em className="italic">project brief.</em>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[14px] font-light leading-[1.7] text-[#575652]">
              Configure your commission typology, UK site location, scale, and target budget to
              generate a bespoke brief dossier and reserve time with our team.
            </p>
          </div>
        </div>

        {/* Bespoke Architectural Dossier Container */}
        <div className="border border-[#DEDAD0] bg-[#F6F4EF]">
          {/* Step Navigation Header */}
          <div className="grid grid-cols-1 divide-y divide-[#DEDAD0] border-b border-[#DEDAD0] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stepMeta.map((step) => {
              const isCurrent = !submittedRef && currentStep === step.num
              const isCompleted = submittedRef !== null || currentStep > step.num
              return (
                <button
                  key={step.num}
                  type="button"
                  disabled={Boolean(submittedRef)}
                  onClick={() => handleGoToStep(step.num)}
                  className={`flex items-center justify-between px-6 py-5 text-left transition-colors sm:px-8 ${
                    isCurrent
                      ? 'bg-[#FFFFFF] border-b-2 border-b-[#8E5434] sm:border-b-0 sm:shadow-[inset_0_-2px_0_#8E5434]'
                      : isCompleted
                      ? 'bg-[#F6F4EF] hover:bg-white/60 cursor-pointer'
                      : 'opacity-55 cursor-default'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-editorial text-xl italic ${
                        isCurrent ? 'text-[#8E5434]' : 'text-[#141413]'
                      }`}
                    >
                      {step.roman}.
                    </span>
                    <div>
                      <p className="text-[10px] tracking-[0.18em] text-[#7B7973] uppercase">
                        Stage 0{step.num}
                      </p>
                      <p className="mt-0.5 text-xs font-medium tracking-[0.04em] text-[#141413] sm:text-sm">
                        {step.label}
                      </p>
                    </div>
                  </div>
                  {isCompleted && <Check className="h-3.5 w-3.5 text-[#8E5434]" />}
                </button>
              )
            })}
          </div>

          {/* Prefill Notice */}
          {formData.referenceLabel && !submittedRef && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DEDAD0] bg-[#FFFFFF] px-6 py-3.5 sm:px-8">
              <p className="text-xs text-[#575652]">
                Brief pre-configured from{' '}
                <span className="font-medium text-[#141413]">{formData.referenceLabel}</span> —{' '}
                typology set to{' '}
                <span className="font-medium text-[#8E5434]">{formData.typology}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  updateField('referenceLabel', '')
                  if (onClearPrefill) onClearPrefill()
                }}
                className="text-[10px] tracking-[0.18em] text-[#7B7973] uppercase underline underline-offset-4 hover:text-[#141413] cursor-pointer"
              >
                Clear Reference
              </button>
            </div>
          )}

          {/* Body */}
          <div className="p-6 sm:p-10 lg:p-12">
            {submittedRef ? (
              <div className="animate-fade-slide-up">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-7">
                    <p className="text-[10px] font-medium tracking-[0.24em] text-[#8E5434] uppercase">
                      Brief Logged · Reference {submittedRef}
                    </p>
                    <h3 className="mt-3 font-editorial text-3xl font-light text-[#141413] sm:text-4xl">
                      Thank you, {formData.name}. Your consultation is provisionally reserved.
                    </h3>
                    <p className="mt-4 text-sm font-light leading-[1.75] text-[#575652]">
                      A senior consultant at 2Dio Architecture will respond within 24 hours ahead of
                      your{' '}
                      <span className="font-medium text-[#141413]">
                        {formData.consultationType}
                      </span>{' '}
                      requested for{' '}
                      <span className="font-medium text-[#141413]">
                        {formatDateDisplay(formData.preferredDate)} at {formData.preferredTime}
                      </span>
                      . Dossier copy prepared for{' '}
                      <span className="underline decoration-[#DEDAD0] underline-offset-4">
                        {formData.email}
                      </span>
                      .
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-2 bg-[#141413] px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-[#F6F4EF] uppercase transition-colors hover:bg-[#8E5434] cursor-pointer"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Brief Copied' : 'Copy Brief'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadBrief}
                        className="inline-flex items-center gap-2 border border-[#141413] bg-transparent px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-[#141413] uppercase transition-colors hover:bg-[#141413] hover:text-[#F6F4EF] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download Brief (.txt)</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-2 py-2 text-[11px] tracking-[0.16em] text-[#7B7973] uppercase transition-colors hover:text-[#141413] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Start Another Brief</span>
                      </button>
                    </div>
                  </div>

                  {/* Confirmation Dossier Card */}
                  <div className="border border-[#DEDAD0] bg-white p-7 lg:col-span-5">
                    <div className="flex items-baseline justify-between border-b border-[#DEDAD0] pb-4">
                      <span className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">
                        Commission Summary
                      </span>
                      <span className="text-xs font-medium tracking-[0.1em] text-[#8E5434]">
                        {submittedRef}
                      </span>
                    </div>

                    <dl className="mt-5 space-y-3 text-xs">
                      <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/50 pb-2.5">
                        <dt className="text-[#7B7973]">Typology</dt>
                        <dd className="text-right font-medium text-[#141413]">
                          {formData.typology}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/50 pb-2.5">
                        <dt className="text-[#7B7973]">Deliverables</dt>
                        <dd className="text-right font-medium text-[#141413]">
                          {formData.services.join(', ')}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/50 pb-2.5">
                        <dt className="text-[#7B7973]">Location</dt>
                        <dd className="text-right font-medium text-[#141413]">
                          {formData.location}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/50 pb-2.5">
                        <dt className="text-[#7B7973]">Floor Area</dt>
                        <dd className="text-right font-medium text-[#141413]">{formattedArea}</dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/50 pb-2.5">
                        <dt className="text-[#7B7973]">Budget</dt>
                        <dd className="text-right font-medium text-[#141413]">{formData.budget}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#7B7973]">Timeline</dt>
                        <dd className="text-right font-medium text-[#141413]">
                          {formData.startWindow}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* STEP 1 */}
                {currentStep === 1 && (
                  <div className="animate-fade-slide-up">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-editorial text-2xl font-normal text-[#141413] sm:text-3xl">
                        Select project typology &amp; architectural deliverables
                      </h3>
                      <span className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">
                        Stage I of III
                      </span>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {TYPOLOGY_OPTIONS.map((option) => {
                        const IconComponent = ICON_MAP[option.icon] || Home
                        const selected = formData.typology === option.id
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => updateField('typology', option.id)}
                            className={`group flex flex-col justify-between border p-6 text-left transition-all duration-300 cursor-pointer ${
                              selected
                                ? 'border-[#141413] bg-white'
                                : 'border-[#DEDAD0] bg-white/45 hover:border-[#141413]/45 hover:bg-white'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <IconComponent
                                  className={`h-4 w-4 transition-colors ${
                                    selected ? 'text-[#8E5434]' : 'text-[#575652]'
                                  }`}
                                />
                                <span
                                  className={`h-2 w-2 rounded-full transition-colors ${
                                    selected ? 'bg-[#8E5434]' : 'bg-[#DEDAD0]'
                                  }`}
                                />
                              </div>

                              <h4 className="mt-6 font-editorial text-xl font-normal text-[#141413]">
                                {option.title}
                              </h4>
                              <p className="mt-2 text-xs font-light leading-relaxed text-[#575652]">
                                {option.subtitle}
                              </p>
                            </div>

                            <p className="mt-6 border-t border-[#DEDAD0] pt-3.5 text-[10px] tracking-[0.14em] text-[#7B7973] uppercase">
                              {option.stageHint}
                            </p>
                          </button>
                        )
                      })}
                    </div>

                    {/* Deliverable Focus Selector */}
                    <div className="mt-8 border-t border-[#DEDAD0] pt-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase">
                          Deliverables Required
                        </span>
                        <span className="font-editorial text-sm italic text-[#8E5434]">
                          Complimentary 3D room visual included with residential planning
                        </span>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {SERVICE_FOCUS_TAGS.map((tag) => {
                          const active = formData.services.includes(tag)
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleService(tag)}
                              className={`inline-flex items-center gap-2 border px-4 py-2 text-xs transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#141413] bg-[#141413] text-[#F6F4EF]'
                                  : 'border-[#DEDAD0] bg-white/70 text-[#575652] hover:border-[#141413]/50'
                              }`}
                            >
                              {active && <Check className="h-3 w-3 text-[#8E5434]" />}
                              <span>{tag}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="mt-10 flex justify-end border-t border-[#DEDAD0] pt-7">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="inline-flex items-center gap-2.5 bg-[#141413] px-7 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#F6F4EF] uppercase transition-colors hover:bg-[#8E5434] cursor-pointer"
                      >
                        <span>Continue to Site &amp; Scope</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {currentStep === 2 && (
                  <div className="animate-fade-slide-up">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-editorial text-2xl font-normal text-[#141413] sm:text-3xl">
                        Define site location, approximate area &amp; budget
                      </h3>
                      <span className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">
                        Stage II of III
                      </span>
                    </div>

                    <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
                      {/* Left Column */}
                      <div className="space-y-8">
                        <div>
                          <label
                            htmlFor="uk-location"
                            className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase"
                          >
                            UK Postcode or Region
                          </label>
                          <input
                            id="uk-location"
                            type="text"
                            value={formData.location}
                            onChange={(e) => updateField('location', e.target.value)}
                            placeholder="e.g., LS1 · Leeds, or E2 · London"
                            className={`mt-3 w-full border-b bg-transparent px-0 py-3 text-base text-[#141413] placeholder:text-[#7B7973]/60 focus:outline-none transition-colors ${
                              errors.location
                                ? 'border-red-600'
                                : 'border-[#CFCAC0] focus:border-[#141413]'
                            }`}
                          />
                          {errors.location && (
                            <p className="mt-2 text-xs text-red-600">{errors.location}</p>
                          )}

                          <div className="mt-3.5 flex flex-wrap gap-2">
                            {REGION_SUGGESTIONS.map((region) => (
                              <button
                                key={region}
                                type="button"
                                onClick={() => updateField('location', region)}
                                className={`border px-2.5 py-1 text-[10px] tracking-[0.1em] transition-colors cursor-pointer ${
                                  formData.location === region
                                    ? 'border-[#141413] bg-[#141413] text-[#F6F4EF]'
                                    : 'border-[#DEDAD0] bg-white/60 text-[#575652] hover:border-[#141413]/40'
                                }`}
                              >
                                {region}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="border border-[#DEDAD0] bg-white p-6">
                          <div className="flex items-baseline justify-between">
                            <label
                              htmlFor="floor-area-slider"
                              className="text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase"
                            >
                              Approximate Floor Area
                            </label>
                            <span className="font-editorial text-3xl text-[#8E5434]">
                              {formattedArea}
                            </span>
                          </div>

                          <div className="mt-6">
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
                            <div className="mt-3 flex justify-between text-[10px] tracking-[0.1em] text-[#7B7973]">
                              <span>50 m²</span>
                              <span>250 m²</span>
                              <span>500 m²</span>
                              <span>750 m²</span>
                              <span>1,000+ m²</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Column */}
                      <div className="space-y-8">
                        <div>
                          <span className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase">
                            Target Construction Budget
                          </span>
                          <div className="mt-3 grid grid-cols-2 gap-3">
                            {BUDGET_BRACKETS.map((bracket) => {
                              const active = formData.budget === bracket
                              return (
                                <button
                                  key={bracket}
                                  type="button"
                                  onClick={() => updateField('budget', bracket)}
                                  className={`flex items-center justify-between border px-4 py-4 text-left text-sm transition-all cursor-pointer ${
                                    active
                                      ? 'border-[#141413] bg-[#141413] text-[#F6F4EF]'
                                      : 'border-[#DEDAD0] bg-white/70 text-[#575652] hover:border-[#141413]/50'
                                  }`}
                                >
                                  <span className="font-editorial text-lg">{bracket}</span>
                                  {active && <Check className="h-3.5 w-3.5 text-[#8E5434]" />}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div>
                          <span className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase">
                            Target Start Window
                          </span>
                          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {START_WINDOWS.map((windowOpt) => {
                              const active = formData.startWindow === windowOpt
                              return (
                                <button
                                  key={windowOpt}
                                  type="button"
                                  onClick={() => updateField('startWindow', windowOpt)}
                                  className={`flex items-center justify-between border px-4 py-3.5 text-left text-xs transition-all cursor-pointer ${
                                    active
                                      ? 'border-[#141413] bg-white font-medium text-[#141413]'
                                      : 'border-[#DEDAD0] bg-white/50 text-[#575652] hover:border-[#141413]/40'
                                  }`}
                                >
                                  <span>{windowOpt}</span>
                                  {active && <span className="h-2 w-2 rounded-full bg-[#8E5434]" />}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DEDAD0] pt-7">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="inline-flex items-center gap-2 border border-[#DEDAD0] bg-white px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-[#141413] uppercase transition-colors hover:border-[#141413] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (validateStep2()) setCurrentStep(3)
                        }}
                        className="inline-flex items-center gap-2.5 bg-[#141413] px-7 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#F6F4EF] uppercase transition-colors hover:bg-[#8E5434] cursor-pointer"
                      >
                        <span>Review Dossier &amp; Book</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {currentStep === 3 && (
                  <form onSubmit={handleSubmit} noValidate className="animate-fade-slide-up">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-editorial text-2xl font-normal text-[#141413] sm:text-3xl">
                        Project Brief Summary &amp; consultation appointment
                      </h3>
                      <span className="text-[10px] tracking-[0.2em] text-[#7B7973] uppercase">
                        Stage III of III
                      </span>
                    </div>

                    <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                      {/* Auto-Generated Project Brief Summary */}
                      <div className="lg:col-span-5">
                        <div className="border border-[#DEDAD0] bg-white p-7">
                          <div className="flex items-baseline justify-between border-b border-[#DEDAD0] pb-4">
                            <div>
                              <p className="text-[10px] tracking-[0.22em] text-[#8E5434] uppercase">
                                Project Brief Summary
                              </p>
                              <h4 className="mt-1 font-editorial text-2xl text-[#141413]">
                                {formData.typology}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() => setCurrentStep(2)}
                              className="text-[10px] tracking-[0.18em] text-[#7B7973] uppercase underline underline-offset-4 hover:text-[#141413] cursor-pointer"
                            >
                              Edit
                            </button>
                          </div>

                          <dl className="mt-5 space-y-3.5 text-xs">
                            <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/60 pb-2.5">
                              <dt className="text-[#7B7973]">Deliverables</dt>
                              <dd className="text-right font-medium text-[#141413]">
                                {formData.services.join(', ')}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/60 pb-2.5">
                              <dt className="text-[#7B7973]">UK Location</dt>
                              <dd className="text-right font-medium text-[#141413]">
                                {formData.location}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/60 pb-2.5">
                              <dt className="text-[#7B7973]">Floor Area</dt>
                              <dd className="text-right font-medium text-[#141413]">
                                {formattedArea}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/60 pb-2.5">
                              <dt className="text-[#7B7973]">Target Budget</dt>
                              <dd className="text-right font-medium text-[#141413]">
                                {formData.budget}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-[#DEDAD0]/60 pb-2.5">
                              <dt className="text-[#7B7973]">Start Window</dt>
                              <dd className="text-right font-medium text-[#141413]">
                                {formData.startWindow}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-4 pt-1">
                              <dt className="text-[#7B7973]">Consultation</dt>
                              <dd className="text-right font-medium text-[#8E5434]">
                                {formData.consultationType}
                              </dd>
                            </div>
                          </dl>

                          <p className="mt-6 border-t border-[#DEDAD0] pt-4 text-[11px] font-light text-[#7B7973]">
                            Prefer to speak directly? Call{' '}
                            <a
                              href={STUDIO_INFO.phoneHref}
                              className="text-[#141413] underline underline-offset-4"
                            >
                              {STUDIO_INFO.phoneDisplay}
                            </a>
                            .
                          </p>
                        </div>
                      </div>

                      {/* Appointment & Contact */}
                      <div className="space-y-7 lg:col-span-7">
                        <div>
                          <span className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase">
                            Consultation Format
                          </span>
                          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {CONSULTATION_TYPES.map((type) => {
                              const active = formData.consultationType === type.id
                              return (
                                <button
                                  key={type.id}
                                  type="button"
                                  onClick={() => updateField('consultationType', type.id)}
                                  className={`border p-5 text-left transition-all cursor-pointer ${
                                    active
                                      ? 'border-[#141413] bg-white'
                                      : 'border-[#DEDAD0] bg-white/50 hover:border-[#141413]/40'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] tracking-[0.16em] text-[#8E5434] uppercase">
                                      {type.badge}
                                    </span>
                                    <span
                                      className={`h-2 w-2 rounded-full ${
                                        active ? 'bg-[#8E5434]' : 'bg-[#DEDAD0]'
                                      }`}
                                    />
                                  </div>
                                  <p className="mt-3 font-editorial text-xl text-[#141413]">
                                    {type.title}
                                  </p>
                                  <p className="mt-1.5 text-xs font-light leading-relaxed text-[#575652]">
                                    {type.description}
                                  </p>
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="preferred-date"
                              className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase"
                            >
                              Preferred Date
                            </label>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {upcomingDates.slice(0, 3).map((day) => (
                                <button
                                  key={day.iso}
                                  type="button"
                                  onClick={() => updateField('preferredDate', day.iso)}
                                  className={`border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                                    formData.preferredDate === day.iso
                                      ? 'border-[#141413] bg-[#141413] text-[#F6F4EF]'
                                      : 'border-[#DEDAD0] bg-white text-[#575652] hover:border-[#141413]/40'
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
                              className={`mt-2.5 w-full border bg-white px-3.5 py-2.5 text-xs text-[#141413] focus:outline-none ${
                                errors.preferredDate
                                  ? 'border-red-600'
                                  : 'border-[#DEDAD0] focus:border-[#141413]'
                              }`}
                            />
                            {errors.preferredDate && (
                              <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
                            )}
                          </div>

                          <div>
                            <span className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase">
                              Preferred Time (UK)
                            </span>
                            <div className="mt-3 grid grid-cols-2 gap-2">
                              {TIME_SLOTS.map((slot) => {
                                const active = formData.preferredTime === slot
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => updateField('preferredTime', slot)}
                                    className={`border px-3 py-2.5 text-xs tracking-[0.06em] transition-colors cursor-pointer ${
                                      active
                                        ? 'border-[#141413] bg-[#141413] text-[#F6F4EF]'
                                        : 'border-[#DEDAD0] bg-white text-[#575652] hover:border-[#141413]/40'
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                          <div>
                            <label
                              htmlFor="client-name"
                              className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase"
                            >
                              Full Name
                            </label>
                            <input
                              id="client-name"
                              type="text"
                              value={formData.name}
                              onChange={(e) => updateField('name', e.target.value)}
                              placeholder="Eleanor Vance"
                              className={`mt-2 w-full border-b bg-transparent px-0 py-2.5 text-sm text-[#141413] placeholder:text-[#7B7973]/60 focus:outline-none ${
                                errors.name
                                  ? 'border-red-600'
                                  : 'border-[#CFCAC0] focus:border-[#141413]'
                              }`}
                            />
                            {errors.name && (
                              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="client-email"
                              className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase"
                            >
                              Email Address
                            </label>
                            <input
                              id="client-email"
                              type="email"
                              value={formData.email}
                              onChange={(e) => updateField('email', e.target.value)}
                              placeholder="eleanor@example.co.uk"
                              className={`mt-2 w-full border-b bg-transparent px-0 py-2.5 text-sm text-[#141413] placeholder:text-[#7B7973]/60 focus:outline-none ${
                                errors.email
                                  ? 'border-red-600'
                                  : 'border-[#CFCAC0] focus:border-[#141413]'
                              }`}
                            />
                            {errors.email && (
                              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="client-phone"
                              className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase"
                            >
                              Telephone (Optional)
                            </label>
                            <input
                              id="client-phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => updateField('phone', e.target.value)}
                              placeholder="07xxx xxxxxx"
                              className="mt-2 w-full border-b border-[#CFCAC0] bg-transparent px-0 py-2.5 text-sm text-[#141413] placeholder:text-[#7B7973]/60 focus:border-[#141413] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="client-notes"
                            className="block text-[10px] font-medium tracking-[0.2em] text-[#141413] uppercase"
                          >
                            Site Context or Aspirations (Optional)
                          </label>
                          <textarea
                            id="client-notes"
                            rows={2}
                            value={formData.notes}
                            onChange={(e) => updateField('notes', e.target.value)}
                            placeholder="Listed building status, HMO licensing, permitted development query, or design notes..."
                            className="mt-2 w-full resize-none border-b border-[#CFCAC0] bg-transparent px-0 py-2 text-sm text-[#141413] placeholder:text-[#7B7973]/60 focus:border-[#141413] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DEDAD0] pt-7">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="inline-flex items-center gap-2 border border-[#DEDAD0] bg-white px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-[#141413] uppercase transition-colors hover:border-[#141413] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 bg-[#8E5434] px-7 py-3.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#6E3F25] cursor-pointer"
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
