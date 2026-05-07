// Types for data returned from the dashboard's main Supabase query.
// All nested fields come from Supabase's FK-following select syntax.

export type WaiverRow = {
  waiver_type: string
  signed: boolean
}

export type GuardianRow = {
  id: string
  full_name: string
  relationship: string | null
  home_phone: string | null
  cell_phone: string | null
  work_phone: string | null
  email: string | null
  is_primary: boolean
}

export type EmergencyContactRow = {
  id: string
  full_name: string
  relationship: string | null
  phone: string | null
}

export type MedicalRow = {
  id: string
  physician_name: string | null
  physician_phone: string | null
  insurance_provider: string | null
  policy_number: string | null
  group_number: string | null
  known_conditions: string | null
  allergies: string | null
  current_medications: string | null
  concussion_history: boolean
}

export type AthleteRow = {
  id: string
  full_legal_name: string
  date_of_birth: string
  grade: number
  gender: string | null
  home_address: string | null
  city: string | null
  state: string | null
  zip: string | null
  student_id_number: string | null
  guardians: GuardianRow[]
  emergency_contacts: EmergencyContactRow[]
  medical_info: MedicalRow[]
}

export type RegistrationWithDetails = {
  id: string
  registration_status: 'pending' | 'approved' | 'denied'
  physical_on_file: boolean
  physical_date: string | null
  physical_physician: string | null
  academic_year: string
  season: string
  created_at: string
  sports: { id: string; name: string; season: string } | null
  athletes: AthleteRow | null
  waivers: WaiverRow[]
}

// Derived summary shown on the sport cards at the top of the dashboard
export type SportSummary = {
  id: string
  name: string
  season: string
  total: number
  pending: number
  approved: number
  denied: number
  noPhysical: number
}
