import type { Sport } from '@/lib/supabase/types'

export type FormData = {
  // Step 1 — Student
  full_legal_name: string
  date_of_birth: string
  grade: string
  gender: string
  home_address: string
  city: string
  state: string
  zip: string
  student_id_number: string
  // Step 2 — Sport
  sport_id: string
  // Step 3 — Guardians
  guardian1_full_name: string
  guardian1_relationship: string
  guardian1_home_phone: string
  guardian1_cell_phone: string
  guardian1_work_phone: string
  guardian1_email: string
  has_second_guardian: boolean
  guardian2_full_name: string
  guardian2_relationship: string
  guardian2_home_phone: string
  guardian2_cell_phone: string
  guardian2_work_phone: string
  guardian2_email: string
  // Step 4 — Emergency contact
  emergency_full_name: string
  emergency_relationship: string
  emergency_phone: string
  // Step 5 — Medical
  physician_name: string
  physician_phone: string
  insurance_provider: string
  policy_number: string
  group_number: string
  known_conditions: string
  allergies: string
  current_medications: string
  concussion_history: boolean
  // Step 6 — Physical
  physical_on_file: boolean
  physical_date: string
  physical_physician: string
  // Step 7 — Waivers
  waiver_concussion: boolean
  waiver_risk: boolean
  waiver_liability: boolean
  waiver_conduct: boolean
  waiver_photo: boolean
}

export type StepProps = {
  formData: FormData
  errors: Record<string, string>
  update: (field: keyof FormData, value: string | boolean) => void
}

export type Step2Props = StepProps & { sports: Sport[] }

export const INITIAL_FORM_DATA: FormData = {
  full_legal_name: '', date_of_birth: '', grade: '', gender: '',
  home_address: '', city: '', state: '', zip: '', student_id_number: '',
  sport_id: '',
  guardian1_full_name: '', guardian1_relationship: '',
  guardian1_home_phone: '', guardian1_cell_phone: '',
  guardian1_work_phone: '', guardian1_email: '',
  has_second_guardian: false,
  guardian2_full_name: '', guardian2_relationship: '',
  guardian2_home_phone: '', guardian2_cell_phone: '',
  guardian2_work_phone: '', guardian2_email: '',
  emergency_full_name: '', emergency_relationship: '', emergency_phone: '',
  physician_name: '', physician_phone: '',
  insurance_provider: '', policy_number: '', group_number: '',
  known_conditions: '', allergies: '', current_medications: '',
  concussion_history: false,
  physical_on_file: false, physical_date: '', physical_physician: '',
  waiver_concussion: false, waiver_risk: false,
  waiver_liability: false, waiver_conduct: false, waiver_photo: false,
}

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
]
