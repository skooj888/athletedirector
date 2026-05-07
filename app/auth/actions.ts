'use server'

import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { redirect } from 'next/navigation'

// For MVP: every new AD account is automatically linked to the test school.
// Replace with an invitation/onboarding flow when multi-school support is added.
const SCHOOL_ID = 'a1b2c3d4-0000-0000-0000-000000000001'

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

// Called after a successful signUp to link the new user's profile to the school
export async function linkProfileToSchool(): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  const service = createServiceClient()
  await service
    .from('profiles')
    .update({ school_id: SCHOOL_ID })
    .eq('id', user.id)
}
