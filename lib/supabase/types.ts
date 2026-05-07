// TypeScript types that mirror every table in Supabase.
// If you add a column in Supabase, add it here too so the
// rest of the codebase stays in sync.

export type Season = 'fall' | 'winter' | 'spring'
export type RegistrationStatus = 'pending' | 'approved' | 'denied'
export type WaiverType =
  | 'concussion_acknowledgment'
  | 'assumption_of_risk'
  | 'liability_waiver'
  | 'conduct_code'
  | 'photo_release'
  | 'transportation_permission'

// ---------- Row types (one type per table) ----------

export type School = {
  id: string
  name: string
  address: string | null
  city: string | null
  state: string | null
  zip: string | null
  phone: string | null
  created_at: string
}

export type Profile = {
  id: string
  school_id: string | null
  full_name: string | null
  created_at: string
}

export type Sport = {
  id: string
  school_id: string
  name: string
  season: Season
  is_active: boolean
  created_at: string
}

export type Athlete = {
  id: string
  school_id: string
  full_legal_name: string
  date_of_birth: string
  grade: number
  gender: string | null
  home_address: string | null
  city: string | null
  state: string | null
  zip: string | null
  student_id_number: string | null
  created_at: string
}

export type Guardian = {
  id: string
  athlete_id: string
  full_name: string
  relationship: string | null
  home_phone: string | null
  cell_phone: string | null
  work_phone: string | null
  email: string | null
  is_primary: boolean
  created_at: string
}

export type EmergencyContact = {
  id: string
  athlete_id: string
  full_name: string
  relationship: string | null
  phone: string | null
  created_at: string
}

export type MedicalInfo = {
  id: string
  athlete_id: string
  physician_name: string | null
  physician_phone: string | null
  insurance_provider: string | null
  policy_number: string | null
  group_number: string | null
  known_conditions: string | null
  allergies: string | null
  current_medications: string | null
  concussion_history: boolean
  created_at: string
}

export type SportRegistration = {
  id: string
  athlete_id: string
  sport_id: string
  school_id: string
  season: Season
  academic_year: string
  physical_on_file: boolean
  physical_date: string | null
  physical_physician: string | null
  registration_status: RegistrationStatus
  created_at: string
}

export type Waiver = {
  id: string
  athlete_id: string
  sport_registration_id: string
  waiver_type: WaiverType
  signed: boolean
  signed_at: string | null
  signed_by: string | null
  created_at: string
}

// ---------- Database interface (used by the Supabase client) ----------
// This lets createClient() know the shape of every table so you get
// autocomplete on things like supabase.from('athletes').select('grade')

export type Database = {
  public: {
    Tables: {
      schools: { Row: School; Insert: Omit<School, 'id' | 'created_at'>; Update: Partial<Omit<School, 'id' | 'created_at'>> }
      profiles: { Row: Profile; Insert: Omit<Profile, 'created_at'>; Update: Partial<Omit<Profile, 'id' | 'created_at'>> }
      sports: { Row: Sport; Insert: Omit<Sport, 'id' | 'created_at'>; Update: Partial<Omit<Sport, 'id' | 'created_at'>> }
      athletes: { Row: Athlete; Insert: Omit<Athlete, 'id' | 'created_at'>; Update: Partial<Omit<Athlete, 'id' | 'created_at'>> }
      guardians: { Row: Guardian; Insert: Omit<Guardian, 'id' | 'created_at'>; Update: Partial<Omit<Guardian, 'id' | 'created_at'>> }
      emergency_contacts: { Row: EmergencyContact; Insert: Omit<EmergencyContact, 'id' | 'created_at'>; Update: Partial<Omit<EmergencyContact, 'id' | 'created_at'>> }
      medical_info: { Row: MedicalInfo; Insert: Omit<MedicalInfo, 'id' | 'created_at'>; Update: Partial<Omit<MedicalInfo, 'id' | 'created_at'>> }
      sport_registrations: { Row: SportRegistration; Insert: Omit<SportRegistration, 'id' | 'created_at'>; Update: Partial<Omit<SportRegistration, 'id' | 'created_at'>> }
      waivers: { Row: Waiver; Insert: Omit<Waiver, 'id' | 'created_at'>; Update: Partial<Omit<Waiver, 'id' | 'created_at'>> }
    }
  }
}
