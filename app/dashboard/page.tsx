import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import DashboardClient from './DashboardClient'
import type { RegistrationWithDetails, SportSummary } from './types'

const SCHOOL_ID = 'a1b2c3d4-0000-0000-0000-000000000001'
const SCHOOL_NAME = 'Lincoln High School'

export default async function DashboardPage() {
  // Verify the user is logged in — proxy.ts handles the redirect,
  // but we also check here so we have the user object for the UI.
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Use the service client so we can read all school data regardless of RLS
  const service = createServiceClient()

  // Fetch all active sports for this school
  const { data: sportsData } = await service
    .from('sports')
    .select('id, name, season')
    .eq('school_id', SCHOOL_ID)
    .eq('is_active', true)
    .order('name')

  const sports = (sportsData ?? []) as { id: string; name: string; season: string }[]

  // Fetch all registrations with every related table we need for the detail panel.
  // Supabase follows FK relationships: athletes → guardians, emergency_contacts, medical_info
  const { data: rawRegistrations } = await service
    .from('sport_registrations')
    .select(`
      id,
      registration_status,
      physical_on_file,
      physical_date,
      physical_physician,
      academic_year,
      season,
      created_at,
      sports ( id, name, season ),
      athletes (
        id, full_legal_name, date_of_birth, grade, gender,
        home_address, city, state, zip, student_id_number,
        guardians ( id, full_name, relationship, home_phone, cell_phone, work_phone, email, is_primary ),
        emergency_contacts ( id, full_name, relationship, phone ),
        medical_info ( id, physician_name, physician_phone, insurance_provider, policy_number,
                       group_number, known_conditions, allergies, current_medications, concussion_history )
      ),
      waivers ( waiver_type, signed )
    `)
    .eq('school_id', SCHOOL_ID)
    .order('created_at', { ascending: false })

  const registrations = (rawRegistrations ?? []) as unknown as RegistrationWithDetails[]

  // Build per-sport summary stats for the cards at the top
  const summaries: SportSummary[] = sports.map((sport) => {
    const regs = registrations.filter((r) => r.sports?.id === sport.id)
    return {
      id: sport.id,
      name: sport.name,
      season: sport.season,
      total: regs.length,
      pending: regs.filter((r) => r.registration_status === 'pending').length,
      approved: regs.filter((r) => r.registration_status === 'approved').length,
      denied: regs.filter((r) => r.registration_status === 'denied').length,
      noPhysical: regs.filter((r) => !r.physical_on_file).length,
    }
  })

  return (
    <DashboardClient
      userEmail={user.email ?? ''}
      schoolName={SCHOOL_NAME}
      summaries={summaries}
      registrations={registrations}
    />
  )
}
