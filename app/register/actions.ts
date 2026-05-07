'use server'

// All database writes for the registration form happen here, on the server.
// Using the service role client means RLS is bypassed — this is intentional
// and safe because this code never runs in the browser.

import { createServiceClient } from '@/lib/supabase/service'
import type { FormData as RegFormData } from './types'

const SCHOOL_ID = 'a1b2c3d4-0000-0000-0000-000000000001'

export type SubmitResult =
  | { success: true }
  | { success: false; error: string }

export async function submitRegistration(
  formData: RegFormData
): Promise<SubmitResult> {
  const supabase = createServiceClient()

  try {
    // Validate the selected sport belongs to this school (never trust client data)
    const { data: sport, error: sportErr } = await supabase
      .from('sports')
      .select('id, season')
      .eq('id', formData.sport_id)
      .eq('school_id', SCHOOL_ID)
      .eq('is_active', true)
      .single()

    if (sportErr || !sport) {
      return { success: false, error: 'The selected sport is not available. Please go back and choose again.' }
    }

    const now = new Date()
    const academic_year =
      now.getMonth() >= 7
        ? `${now.getFullYear()}-${now.getFullYear() + 1}`
        : `${now.getFullYear() - 1}-${now.getFullYear()}`

    // 1. Insert athlete
    const { data: athleteRow, error: err1 } = await supabase
      .from('athletes')
      .insert({
        school_id: SCHOOL_ID,
        full_legal_name: formData.full_legal_name.trim(),
        date_of_birth: formData.date_of_birth,
        grade: parseInt(formData.grade),
        gender: formData.gender,
        home_address: formData.home_address.trim(),
        city: formData.city.trim(),
        state: formData.state,
        zip: formData.zip.trim(),
        student_id_number: formData.student_id_number.trim() || null,
      })
      .select('id')
      .single()
    if (err1) throw new Error(`Athlete insert failed: ${err1.message}`)
    const athleteId = (athleteRow as { id: string }).id

    // 2. Insert sport registration
    const { data: regRow, error: err2 } = await supabase
      .from('sport_registrations')
      .insert({
        athlete_id: athleteId,
        sport_id: formData.sport_id,
        school_id: SCHOOL_ID,
        season: (sport as { id: string; season: string }).season,
        academic_year,
        physical_on_file: formData.physical_on_file,
        physical_date: formData.physical_on_file ? formData.physical_date : null,
        physical_physician: formData.physical_on_file ? formData.physical_physician.trim() : null,
        registration_status: 'pending',
      })
      .select('id')
      .single()
    if (err2) throw new Error(`Registration insert failed: ${err2.message}`)
    const registrationId = (regRow as { id: string }).id

    // 3. Insert primary guardian
    const { error: err3 } = await supabase.from('guardians').insert({
      athlete_id: athleteId,
      full_name: formData.guardian1_full_name.trim(),
      relationship: formData.guardian1_relationship,
      home_phone: formData.guardian1_home_phone.trim() || null,
      cell_phone: formData.guardian1_cell_phone.trim() || null,
      work_phone: formData.guardian1_work_phone.trim() || null,
      email: formData.guardian1_email.trim(),
      is_primary: true,
    })
    if (err3) throw new Error(`Primary guardian insert failed: ${err3.message}`)

    // 4. Insert second guardian (optional)
    if (formData.has_second_guardian && formData.guardian2_full_name.trim()) {
      const { error: err4 } = await supabase.from('guardians').insert({
        athlete_id: athleteId,
        full_name: formData.guardian2_full_name.trim(),
        relationship: formData.guardian2_relationship,
        home_phone: formData.guardian2_home_phone.trim() || null,
        cell_phone: formData.guardian2_cell_phone.trim() || null,
        work_phone: formData.guardian2_work_phone.trim() || null,
        email: formData.guardian2_email.trim() || null,
        is_primary: false,
      })
      if (err4) throw new Error(`Second guardian insert failed: ${err4.message}`)
    }

    // 5. Insert emergency contact
    const { error: err5 } = await supabase.from('emergency_contacts').insert({
      athlete_id: athleteId,
      full_name: formData.emergency_full_name.trim(),
      relationship: formData.emergency_relationship,
      phone: formData.emergency_phone.trim(),
    })
    if (err5) throw new Error(`Emergency contact insert failed: ${err5.message}`)

    // 6. Insert medical info
    const { error: err6 } = await supabase.from('medical_info').insert({
      athlete_id: athleteId,
      physician_name: formData.physician_name.trim() || null,
      physician_phone: formData.physician_phone.trim() || null,
      insurance_provider: formData.insurance_provider.trim() || null,
      policy_number: formData.policy_number.trim() || null,
      group_number: formData.group_number.trim() || null,
      known_conditions: formData.known_conditions.trim() || null,
      allergies: formData.allergies.trim() || null,
      current_medications: formData.current_medications.trim() || null,
      concussion_history: formData.concussion_history,
    })
    if (err6) throw new Error(`Medical info insert failed: ${err6.message}`)

    // 7. Insert waivers
    const waiverDefs = [
      { waiver_type: 'concussion_acknowledgment' as const, signed: formData.waiver_concussion },
      { waiver_type: 'assumption_of_risk' as const,        signed: formData.waiver_risk },
      { waiver_type: 'liability_waiver' as const,          signed: formData.waiver_liability },
      { waiver_type: 'conduct_code' as const,              signed: formData.waiver_conduct },
      { waiver_type: 'photo_release' as const,             signed: formData.waiver_photo },
    ]
    const { error: err7 } = await supabase.from('waivers').insert(
      waiverDefs.map((w) => ({
        athlete_id: athleteId,
        sport_registration_id: registrationId,
        waiver_type: w.waiver_type,
        signed: w.signed,
        signed_at: w.signed ? new Date().toISOString() : null,
        signed_by: w.signed ? formData.guardian1_full_name.trim() : null,
      }))
    )
    if (err7) throw new Error(`Waivers insert failed: ${err7.message}`)

    return { success: true }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[submitRegistration]', message)
    return {
      success: false,
      error: 'Something went wrong saving your registration. Please try again. If the problem continues, contact the school directly.',
    }
  }
}
