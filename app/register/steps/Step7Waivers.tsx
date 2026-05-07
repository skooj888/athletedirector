import { SectionHeading } from '../FormComponents'
import type { StepProps, FormData } from '../types'

type WaiverConfig = {
  field: keyof Pick<FormData, 'waiver_concussion' | 'waiver_risk' | 'waiver_liability' | 'waiver_conduct' | 'waiver_photo'>
  title: string
  body: string
}

const WAIVERS: WaiverConfig[] = [
  {
    field: 'waiver_concussion',
    title: 'Concussion Acknowledgment',
    body:
      'I have received and read information about the signs, symptoms, and risks of concussion. I understand that a student athlete who reports concussion symptoms should be immediately removed from play and may not return until cleared by a licensed healthcare professional.',
  },
  {
    field: 'waiver_risk',
    title: 'Assumption of Risk',
    body:
      'I acknowledge that participation in interscholastic athletics involves inherent risks of physical injury including, but not limited to, sprains, fractures, and serious injury. I voluntarily assume all such risks on behalf of my student athlete.',
  },
  {
    field: 'waiver_liability',
    title: 'Liability Waiver',
    body:
      'I hereby release, waive, and discharge the school, its athletic department, coaches, administrators, employees, and volunteers from any and all claims, demands, or causes of action arising out of or related to my student athlete\'s participation in school-sponsored athletic activities.',
  },
  {
    field: 'waiver_conduct',
    title: 'Athletic Code of Conduct',
    body:
      'I have reviewed the school\'s Athletic Code of Conduct with my student athlete. I agree that they will abide by all rules regarding academic eligibility, sportsmanship, attendance at practices and games, and the behavior standards expected of student athletes representing this school.',
  },
  {
    field: 'waiver_photo',
    title: 'Photo & Media Release',
    body:
      'I grant permission for the school and its athletic department to photograph, film, or record my student athlete and to use such images, footage, and likeness for educational, promotional, and news-related purposes, including the school website, social media, and print publications.',
  },
]

export default function Step7Waivers({ formData, errors, update }: StepProps) {
  const allSigned =
    formData.waiver_concussion &&
    formData.waiver_risk &&
    formData.waiver_liability &&
    formData.waiver_conduct &&
    formData.waiver_photo

  const signedCount = WAIVERS.filter((w) => formData[w.field]).length

  return (
    <div className="space-y-5">
      <SectionHeading
        title="Required Waivers"
        description="Read each statement carefully and check the box to indicate your agreement. All five waivers must be signed before the registration can be submitted."
      />

      <div className="flex items-center justify-between rounded-lg bg-gray-50 border border-gray-200 px-4 py-3">
        <span className="text-sm text-gray-600">
          {signedCount} of {WAIVERS.length} waivers acknowledged
        </span>
        <div className="flex gap-1">
          {WAIVERS.map((w, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full ${formData[w.field] ? 'bg-green-500' : 'bg-gray-300'}`}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {WAIVERS.map((waiver) => {
          const checked = formData[waiver.field] as boolean
          const hasError = !!errors[waiver.field]
          return (
            <div
              key={waiver.field}
              className={`rounded-xl border-2 p-5 transition-colors
                ${checked ? 'border-green-400 bg-green-50' : hasError ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}
            >
              <p className="font-semibold text-gray-900 mb-2">{waiver.title}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{waiver.body}</p>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => update(waiver.field, e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-gray-800">
                  I have read and agree to the {waiver.title}
                </span>
              </label>
              {hasError && (
                <p className="mt-2 text-sm text-red-600">{errors[waiver.field]}</p>
              )}
            </div>
          )
        })}
      </div>

      {allSigned && (
        <div className="rounded-lg bg-green-50 border border-green-300 px-4 py-3 text-sm text-green-800 font-medium">
          All waivers acknowledged. You&apos;re ready to submit the registration.
        </div>
      )}
    </div>
  )
}
