'use client'

import { useState } from 'react'
import type { Sport } from '@/lib/supabase/types'
import { INITIAL_FORM_DATA, type FormData } from './types'
import { submitRegistration } from './actions'
import Step1Student from './steps/Step1Student'
import Step2Sport from './steps/Step2Sport'
import Step3Guardian from './steps/Step3Guardian'
import Step4Emergency from './steps/Step4Emergency'
import Step5Medical from './steps/Step5Medical'
import Step6Physical from './steps/Step6Physical'
import Step7Waivers from './steps/Step7Waivers'

type Props = {
  schoolName: string
  sports: Sport[]
}

const STEP_LABELS = [
  'Student Info',
  'Sport',
  'Guardian',
  'Emergency',
  'Medical',
  'Physical',
  'Waivers',
]
const TOTAL_STEPS = STEP_LABELS.length

// ── Progress bar ────────────────────────────────────────────────────────────
function ProgressBar({ current }: { current: number }) {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-indigo-700">
            Step {current} of {TOTAL_STEPS}: {STEP_LABELS[current - 1]}
          </span>
          <span className="text-xs text-gray-400">
            {Math.round((current / TOTAL_STEPS) * 100)}% complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5 mb-3">
          <div
            className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(current / TOTAL_STEPS) * 100}%` }}
          />
        </div>
        <div className="flex justify-between">
          {STEP_LABELS.map((label, i) => {
            const s = i + 1
            const done = s < current
            const active = s === current
            return (
              <div key={s} className="flex flex-col items-center gap-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold
                    ${done ? 'bg-indigo-600 text-white' : active ? 'border-2 border-indigo-600 text-indigo-600' : 'bg-gray-100 text-gray-400'}`}
                >
                  {done ? '✓' : s}
                </div>
                <span className="hidden sm:block text-[10px] text-gray-400 text-center leading-tight max-w-[44px]">
                  {label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── Confirmation screen shown after successful submission ────────────────────
function ConfirmationScreen({ studentName, schoolName }: { studentName: string; schoolName: string }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <span className="text-xl font-bold text-indigo-600">AthleteDirector</span>
        </div>
      </nav>
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Registration Submitted!</h1>
          <p className="text-gray-500 mb-6">
            The registration for <strong>{studentName}</strong> has been received by{' '}
            <strong>{schoolName}</strong>. The athletic director will review the submission and
            follow up with you by email.
          </p>
          <div className="rounded-lg bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-blue-800 text-left">
            <strong>What happens next?</strong>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>The athletic director reviews your submission</li>
              <li>You may be contacted if any information is missing</li>
              <li>Once approved, your student athlete is cleared to participate</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Validation ───────────────────────────────────────────────────────────────
function validateStep(step: number, formData: FormData): Record<string, string> {
  const errors: Record<string, string> = {}

  if (step === 1) {
    if (!formData.full_legal_name.trim()) errors.full_legal_name = 'Full legal name is required'
    if (!formData.date_of_birth) errors.date_of_birth = 'Date of birth is required'
    if (!formData.grade) errors.grade = 'Grade is required'
    if (!formData.gender) errors.gender = 'Gender is required'
    if (!formData.home_address.trim()) errors.home_address = 'Home address is required'
    if (!formData.city.trim()) errors.city = 'City is required'
    if (!formData.state) errors.state = 'State is required'
    if (!formData.zip.trim()) errors.zip = 'ZIP code is required'
    else if (!/^\d{5}(-\d{4})?$/.test(formData.zip)) errors.zip = 'Enter a valid ZIP code'
  }

  if (step === 2) {
    if (!formData.sport_id) errors.sport_id = 'Please select a sport to continue'
  }

  if (step === 3) {
    if (!formData.guardian1_full_name.trim()) errors.guardian1_full_name = 'Name is required'
    if (!formData.guardian1_relationship) errors.guardian1_relationship = 'Relationship is required'
    if (!formData.guardian1_cell_phone.trim() && !formData.guardian1_home_phone.trim())
      errors.guardian1_cell_phone = 'At least one phone number is required'
    if (!formData.guardian1_email.trim()) errors.guardian1_email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(formData.guardian1_email))
      errors.guardian1_email = 'Enter a valid email address'
    if (formData.has_second_guardian) {
      if (!formData.guardian2_full_name.trim()) errors.guardian2_full_name = 'Name is required'
      if (!formData.guardian2_relationship) errors.guardian2_relationship = 'Relationship is required'
    }
  }

  if (step === 4) {
    if (!formData.emergency_full_name.trim()) errors.emergency_full_name = 'Name is required'
    if (!formData.emergency_relationship) errors.emergency_relationship = 'Relationship is required'
    if (!formData.emergency_phone.trim()) errors.emergency_phone = 'Phone number is required'
  }

  // Step 5 is all optional

  if (step === 6) {
    if (formData.physical_on_file) {
      if (!formData.physical_date) errors.physical_date = 'Physical date is required'
      if (!formData.physical_physician.trim()) errors.physical_physician = 'Physician name is required'
    }
  }

  if (step === 7) {
    if (!formData.waiver_concussion) errors.waiver_concussion = 'You must acknowledge this waiver'
    if (!formData.waiver_risk) errors.waiver_risk = 'You must acknowledge this waiver'
    if (!formData.waiver_liability) errors.waiver_liability = 'You must acknowledge this waiver'
    if (!formData.waiver_conduct) errors.waiver_conduct = 'You must acknowledge this waiver'
    if (!formData.waiver_photo) errors.waiver_photo = 'You must acknowledge this waiver'
  }

  return errors
}

// ── Main component ───────────────────────────────────────────────────────────
export default function RegistrationForm({ schoolName, sports }: Props) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function update(field: keyof FormData, value: string | boolean) {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next[field as string]
      return next
    })
  }

  function goNext() {
    const stepErrors = validateStep(step, formData)
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors)
      // Scroll to first error
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setErrors({})
    setStep((s) => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goBack() {
    setStep((s) => s - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit() {
    const stepErrors = validateStep(7, formData)
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors)
      return
    }

    setSubmitting(true)
    setErrors({})

    // All database writes happen in the server action — the browser never
    // touches Supabase directly, which avoids RLS issues with the anon key.
    const result = await submitRegistration(formData)

    if (result.success) {
      setSubmitted(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setErrors({ submit: result.error })
    }

    setSubmitting(false)
  }

  if (submitted) {
    return (
      <ConfirmationScreen
        studentName={formData.full_legal_name}
        schoolName={schoolName}
      />
    )
  }

  const stepProps = { formData, errors, update }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <span className="text-xl font-bold text-indigo-600">AthleteDirector</span>
          <p className="text-xs text-gray-400 mt-0.5">{schoolName} — Athlete Registration</p>
        </div>
      </nav>

      {/* Progress bar */}
      <ProgressBar current={step} />

      {/* Form card */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
          {step === 1 && <Step1Student {...stepProps} />}
          {step === 2 && <Step2Sport {...stepProps} sports={sports} />}
          {step === 3 && <Step3Guardian {...stepProps} />}
          {step === 4 && <Step4Emergency {...stepProps} />}
          {step === 5 && <Step5Medical {...stepProps} />}
          {step === 6 && <Step6Physical {...stepProps} />}
          {step === 7 && <Step7Waivers {...stepProps} />}

          {/* Global submission error */}
          {errors.submit && (
            <div className="mt-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {errors.submit}
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
            {step > 1 ? (
              <button
                onClick={goBack}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Back
              </button>
            ) : (
              <div />
            )}

            {step < TOTAL_STEPS ? (
              <button
                onClick={goNext}
                className="px-7 py-2.5 text-sm font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-7 py-2.5 text-sm font-semibold bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting…' : 'Submit Registration'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
