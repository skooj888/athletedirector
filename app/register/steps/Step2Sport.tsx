import { SectionHeading } from '../FormComponents'
import type { Step2Props } from '../types'
import type { Sport } from '@/lib/supabase/types'

const SEASON_LABELS: Record<string, { label: string; color: string }> = {
  fall:   { label: 'Fall',   color: 'bg-orange-100 text-orange-700' },
  winter: { label: 'Winter', color: 'bg-blue-100 text-blue-700' },
  spring: { label: 'Spring', color: 'bg-green-100 text-green-700' },
}

function groupBySeason(sports: Sport[]) {
  const order = ['fall', 'winter', 'spring']
  return order
    .map((season) => ({
      season,
      sports: sports.filter((s) => s.season === season),
    }))
    .filter((g) => g.sports.length > 0)
}

export default function Step2Sport({ formData, errors, update, sports }: Step2Props) {
  if (sports.length === 0) {
    return (
      <div className="space-y-5">
        <SectionHeading title="Sport Selection" />
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
          <p className="text-gray-500 text-sm">
            No sports are currently open for registration. Please check back later or contact
            your athletic director.
          </p>
        </div>
      </div>
    )
  }

  const groups = groupBySeason(sports)

  return (
    <div className="space-y-5">
      <SectionHeading
        title="Sport Selection"
        description="Select the sport your student athlete is registering for. You can submit a separate registration for each sport."
      />

      {errors.sport_id && (
        <p className="text-sm text-red-600">{errors.sport_id}</p>
      )}

      <div className="space-y-6">
        {groups.map(({ season, sports: seasonSports }) => {
          const meta = SEASON_LABELS[season]
          return (
            <div key={season}>
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${meta.color}`}>
                  {meta.label} Season
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {seasonSports.map((sport) => {
                  const selected = formData.sport_id === sport.id
                  return (
                    <button
                      key={sport.id}
                      type="button"
                      onClick={() => update('sport_id', sport.id)}
                      className={`text-left rounded-xl border-2 px-5 py-4 transition-all
                        ${selected
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">{sport.name}</span>
                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0
                            ${selected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'}`}
                        >
                          {selected && (
                            <span className="w-2 h-2 rounded-full bg-white block" />
                          )}
                        </span>
                      </div>
                      <span className={`mt-1 text-xs font-medium ${meta.color.split(' ')[1]}`}>
                        {meta.label} Season
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
