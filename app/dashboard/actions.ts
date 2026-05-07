'use server'

import { createServiceClient } from '@/lib/supabase/service'
import { revalidatePath } from 'next/cache'

type Status = 'pending' | 'approved' | 'denied'

export async function updateRegistrationStatus(
  registrationId: string,
  status: Status
): Promise<{ error?: string }> {
  const supabase = createServiceClient()

  const { error } = await supabase
    .from('sport_registrations')
    .update({ registration_status: status })
    .eq('id', registrationId)

  if (error) {
    console.error('[updateRegistrationStatus]', error.message)
    return { error: 'Failed to update status. Please try again.' }
  }

  // Tell Next.js to refresh the dashboard data on next load
  revalidatePath('/dashboard')
  return {}
}
