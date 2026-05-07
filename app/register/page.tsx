import { createClient } from '@/lib/supabase/server'
import RegistrationForm from './RegistrationForm'
import type { Sport } from '@/lib/supabase/types'

type Props = {
  searchParams: Promise<{ school?: string }>
}

export default async function RegisterPage({ searchParams }: Props) {
  const { school: schoolIdParam } = await searchParams
  // Hardcoded to the single test school for now.
  // When multi-school support is added this will come from the authenticated AD's profile.
  const HARDCODED_SCHOOL_ID = 'a1b2c3d4-0000-0000-0000-000000000001'
  const HARDCODED_SCHOOL_NAME = 'Lincoln High School'
  const schoolId = schoolIdParam ?? HARDCODED_SCHOOL_ID
  const schoolName = HARDCODED_SCHOOL_NAME

  if (!schoolId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">No school specified. Please use the link provided by your school.</p>
      </div>
    )
  }

  const supabase = await createClient()

  const { data: sports, error } = await supabase
    .from('sports')
    .select('id, name, season, school_id, is_active, created_at')
    .eq('school_id', schoolId)
    .eq('is_active', true)
    .order('name')

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Unable to load registration form. Please try again later.</p>
      </div>
    )
  }

  return (
    <RegistrationForm
      schoolName={schoolName}
      sports={(sports as Sport[]) ?? []}
    />
  )
}
