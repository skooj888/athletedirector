'use client'

import { useState, useMemo, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { signOut } from '@/app/auth/actions'
import { updateRegistrationStatus } from './actions'
import type { RegistrationWithDetails, SportSummary } from './types'

// ── Helpers ──────────────────────────────────────────────────────────────────

const SEASON_COLORS: Record<string, string> = {
  fall:   'bg-orange-100 text-orange-700',
  winter: 'bg-blue-100 text-blue-700',
  spring: 'bg-green-100 text-green-700',
}

const STATUS_STYLES: Record<string, string> = {
  pending:  'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  denied:   'bg-red-100 text-red-800',
}

function allWaiversSigned(waivers: RegistrationWithDetails['waivers']): boolean {
  const required = ['concussion_acknowledgment','assumption_of_risk','liability_waiver','conduct_code','photo_release']
  return required.every((t) => waivers.some((w) => w.waiver_type === t && w.signed))
}

function primaryGuardianEmail(reg: RegistrationWithDetails): string {
  const primary = reg.athletes?.guardians.find((g) => g.is_primary)
  return primary?.email ?? reg.athletes?.guardians[0]?.email ?? '—'
}

function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// ── Sport summary card ────────────────────────────────────────────────────────

function SportCard({
  summary,
  selected,
  onClick,
}: {
  summary: SportSummary
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`text-left rounded-xl border-2 p-4 transition-all w-full
        ${selected ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-indigo-300'}`}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className="font-semibold text-gray-900 text-sm leading-tight">{summary.name}</span>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${SEASON_COLORS[summary.season] ?? 'bg-gray-100 text-gray-600'}`}>
          {summary.season.charAt(0).toUpperCase() + summary.season.slice(1)}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-y-1 text-xs">
        <span className="text-gray-500">Total</span>
        <span className="font-medium text-gray-900 text-right">{summary.total}</span>
        <span className="text-yellow-600">Pending</span>
        <span className="font-medium text-right text-yellow-700">{summary.pending}</span>
        <span className="text-green-600">Approved</span>
        <span className="font-medium text-right text-green-700">{summary.approved}</span>
        {summary.noPhysical > 0 && (
          <>
            <span className="text-red-500">No physical</span>
            <span className="font-medium text-right text-red-600">{summary.noPhysical}</span>
          </>
        )}
      </div>
    </button>
  )
}

// ── Status badge ──────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${STATUS_STYLES[status] ?? 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  )
}

// ── Athlete detail slide-over panel ──────────────────────────────────────────

function DetailPanel({
  reg,
  onClose,
  onStatusChange,
}: {
  reg: RegistrationWithDetails
  onClose: () => void
  onStatusChange: (id: string, status: 'pending' | 'approved' | 'denied') => Promise<void>
}) {
  const [isPending, startTransition] = useTransition()
  const athlete = reg.athletes
  const medical = athlete?.medical_info?.[0] ?? null
  const primaryGuardian = athlete?.guardians.find((g) => g.is_primary) ?? athlete?.guardians[0]
  const secondGuardian = athlete?.guardians.find((g) => !g.is_primary)
  const emergencyContact = athlete?.emergency_contacts?.[0]

  function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
      <div>
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{title}</h4>
        <div className="space-y-2">{children}</div>
      </div>
    )
  }

  function Row({ label, value }: { label: string; value?: string | number | boolean | null }) {
    if (value === null || value === undefined || value === '') return null
    const display = typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value)
    return (
      <div className="flex justify-between text-sm gap-4">
        <span className="text-gray-500 flex-shrink-0">{label}</span>
        <span className="text-gray-900 text-right">{display}</span>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      {/* Panel */}
      <div className="relative bg-white w-full max-w-lg h-full shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white flex-shrink-0">
          <div>
            <h3 className="font-semibold text-gray-900">{athlete?.full_legal_name ?? 'Athlete'}</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {reg.sports?.name} · Grade {athlete?.grade} · {reg.academic_year}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Status + actions */}
        <div className="flex items-center gap-3 px-6 py-3 bg-gray-50 border-b border-gray-200 flex-shrink-0">
          <StatusBadge status={reg.registration_status} />
          <div className="flex gap-2 ml-auto">
            {reg.registration_status !== 'approved' && (
              <button
                disabled={isPending}
                onClick={() => startTransition(() => onStatusChange(reg.id, 'approved'))}
                className="px-3 py-1.5 text-xs font-semibold bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
              >
                Approve
              </button>
            )}
            {reg.registration_status !== 'denied' && (
              <button
                disabled={isPending}
                onClick={() => startTransition(() => onStatusChange(reg.id, 'denied'))}
                className="px-3 py-1.5 text-xs font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
              >
                Deny
              </button>
            )}
            {reg.registration_status !== 'pending' && (
              <button
                disabled={isPending}
                onClick={() => startTransition(() => onStatusChange(reg.id, 'pending'))}
                className="px-3 py-1.5 text-xs font-semibold border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
              >
                Reset to Pending
              </button>
            )}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <Section title="Student">
            <Row label="Full legal name" value={athlete?.full_legal_name} />
            <Row label="Date of birth" value={formatDate(athlete?.date_of_birth)} />
            <Row label="Grade" value={athlete?.grade} />
            <Row label="Gender" value={athlete?.gender} />
            <Row label="Student ID" value={athlete?.student_id_number} />
            <Row label="Address" value={[athlete?.home_address, athlete?.city, athlete?.state, athlete?.zip].filter(Boolean).join(', ')} />
          </Section>

          <Section title="Registration">
            <Row label="Sport" value={reg.sports?.name} />
            <Row label="Season" value={reg.season} />
            <Row label="Academic year" value={reg.academic_year} />
            <Row label="Submitted" value={formatDate(reg.created_at)} />
          </Section>

          <Section title="Physical Examination">
            <Row label="Physical on file" value={reg.physical_on_file} />
            <Row label="Exam date" value={formatDate(reg.physical_date)} />
            <Row label="Examining physician" value={reg.physical_physician} />
          </Section>

          <Section title="Waivers">
            {[
              { type: 'concussion_acknowledgment', label: 'Concussion Acknowledgment' },
              { type: 'assumption_of_risk', label: 'Assumption of Risk' },
              { type: 'liability_waiver', label: 'Liability Waiver' },
              { type: 'conduct_code', label: 'Athletic Code of Conduct' },
              { type: 'photo_release', label: 'Photo & Media Release' },
            ].map(({ type, label }) => {
              const w = reg.waivers.find((w) => w.waiver_type === type)
              return (
                <div key={type} className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className={`font-medium ${w?.signed ? 'text-green-600' : 'text-red-500'}`}>
                    {w?.signed ? '✓ Signed' : '✗ Not signed'}
                  </span>
                </div>
              )
            })}
          </Section>

          <Section title="Primary Guardian">
            <Row label="Name" value={primaryGuardian?.full_name} />
            <Row label="Relationship" value={primaryGuardian?.relationship} />
            <Row label="Cell" value={primaryGuardian?.cell_phone} />
            <Row label="Home" value={primaryGuardian?.home_phone} />
            <Row label="Work" value={primaryGuardian?.work_phone} />
            <Row label="Email" value={primaryGuardian?.email} />
          </Section>

          {secondGuardian && (
            <Section title="Second Guardian">
              <Row label="Name" value={secondGuardian.full_name} />
              <Row label="Relationship" value={secondGuardian.relationship} />
              <Row label="Cell" value={secondGuardian.cell_phone} />
              <Row label="Email" value={secondGuardian.email} />
            </Section>
          )}

          {emergencyContact && (
            <Section title="Emergency Contact">
              <Row label="Name" value={emergencyContact.full_name} />
              <Row label="Relationship" value={emergencyContact.relationship} />
              <Row label="Phone" value={emergencyContact.phone} />
            </Section>
          )}

          {medical && (
            <Section title="Medical Information">
              <Row label="Physician" value={medical.physician_name} />
              <Row label="Physician phone" value={medical.physician_phone} />
              <Row label="Insurance" value={medical.insurance_provider} />
              <Row label="Policy #" value={medical.policy_number} />
              <Row label="Group #" value={medical.group_number} />
              <Row label="Conditions" value={medical.known_conditions} />
              <Row label="Allergies" value={medical.allergies} />
              <Row label="Medications" value={medical.current_medications} />
              <Row label="Concussion history" value={medical.concussion_history} />
            </Section>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Main dashboard component ──────────────────────────────────────────────────

type Props = {
  userEmail: string
  schoolName: string
  summaries: SportSummary[]
  registrations: RegistrationWithDetails[]
}

export default function DashboardClient({ userEmail, schoolName, summaries, registrations }: Props) {
  const router = useRouter()
  const [selectedSportId, setSelectedSportId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReg, setSelectedReg] = useState<RegistrationWithDetails | null>(null)
  // Local status overrides so the table updates instantly without a full page reload
  const [statusOverrides, setStatusOverrides] = useState<Record<string, 'pending' | 'approved' | 'denied'>>({})
  const [signingOut, setSigningOut] = useState(false)

  // Apply search + sport filter
  const filtered = useMemo(() => {
    return registrations.filter((r) => {
      const matchesSport = !selectedSportId || r.sports?.id === selectedSportId
      const name = r.athletes?.full_legal_name?.toLowerCase() ?? ''
      const matchesSearch = !searchQuery || name.includes(searchQuery.toLowerCase())
      return matchesSport && matchesSearch
    })
  }, [registrations, selectedSportId, searchQuery])

  // Merge server data with any local status overrides
  function getStatus(reg: RegistrationWithDetails): 'pending' | 'approved' | 'denied' {
    return statusOverrides[reg.id] ?? reg.registration_status
  }

  async function handleStatusChange(id: string, status: 'pending' | 'approved' | 'denied') {
    // Optimistic update
    setStatusOverrides((prev) => ({ ...prev, [id]: status }))
    if (selectedReg?.id === id) {
      setSelectedReg((prev) => prev ? { ...prev, registration_status: status } : prev)
    }
    const result = await updateRegistrationStatus(id, status)
    if (result.error) {
      // Roll back on failure
      setStatusOverrides((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
      alert(result.error)
    } else {
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-indigo-600">AthleteDirector</span>
            <span className="hidden sm:block text-sm text-gray-400">|</span>
            <span className="hidden sm:block text-sm text-gray-600">{schoolName}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-sm text-gray-500">{userEmail}</span>
            <button
              onClick={async () => { setSigningOut(true); await signOut() }}
              disabled={signingOut}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 disabled:opacity-50 transition-colors"
            >
              {signingOut ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Page heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Registrations</h1>
          <p className="text-sm text-gray-500 mt-1">
            {registrations.length} total registration{registrations.length !== 1 ? 's' : ''} across {summaries.length} sport{summaries.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Sport summary cards */}
        {summaries.length === 0 ? (
          <div className="rounded-xl bg-white border border-gray-200 p-8 text-center text-gray-400 text-sm mb-8">
            No active sports found. Add sports in Supabase to get started.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 mb-8">
            {summaries.map((s) => (
              <SportCard
                key={s.id}
                summary={s}
                selected={selectedSportId === s.id}
                onClick={() => setSelectedSportId(selectedSportId === s.id ? null : s.id)}
              />
            ))}
          </div>
        )}

        {/* Table section */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Table toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by athlete name…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              {selectedSportId && (
                <>
                  <span>Filtered: <strong>{summaries.find(s => s.id === selectedSportId)?.name}</strong></span>
                  <button onClick={() => setSelectedSportId(null)} className="text-indigo-600 hover:underline">
                    Clear
                  </button>
                </>
              )}
              <span className="ml-auto">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
            </div>
          </div>

          {/* Table */}
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-gray-400 text-sm">
              {registrations.length === 0
                ? 'No registrations submitted yet.'
                : 'No registrations match your search.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50">
                  <tr>
                    {['Athlete', 'Grade', 'Sport', 'Status', 'Physical', 'Waivers', 'Guardian Email', 'Actions'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((reg) => {
                    const status = getStatus(reg)
                    const waiversOk = allWaiversSigned(reg.waivers)
                    return (
                      <tr
                        key={reg.id}
                        className="hover:bg-indigo-50/40 cursor-pointer transition-colors"
                        onClick={() => setSelectedReg({ ...reg, registration_status: status })}
                      >
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">
                          {reg.athletes?.full_legal_name ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">{reg.athletes?.grade ?? '—'}</td>
                        <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{reg.sports?.name ?? '—'}</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={status} />
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={reg.physical_on_file ? 'text-green-600 font-medium' : 'text-red-500'}>
                            {reg.physical_on_file ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={waiversOk ? 'text-green-600 font-medium' : 'text-red-500'}>
                            {waiversOk ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600 max-w-[180px] truncate">
                          {primaryGuardianEmail(reg)}
                        </td>
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          <div className="flex gap-1">
                            {status !== 'approved' && (
                              <button
                                onClick={() => handleStatusChange(reg.id, 'approved')}
                                className="px-2.5 py-1 text-xs font-semibold bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                              >
                                Approve
                              </button>
                            )}
                            {status !== 'denied' && (
                              <button
                                onClick={() => handleStatusChange(reg.id, 'denied')}
                                className="px-2.5 py-1 text-xs font-semibold bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                              >
                                Deny
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Athlete detail slide-over */}
      {selectedReg && (
        <DetailPanel
          reg={selectedReg}
          onClose={() => setSelectedReg(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  )
}
