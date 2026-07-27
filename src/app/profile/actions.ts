'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  
  const firstName = formData.get('firstName') as string
  const lastName = formData.get('lastName') as string
  const phone = formData.get('phone') as string
  const email = formData.get('email') as string

  // Get current user to see if email changed
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return { error: 'Not authenticated' }
  }

  let emailUpdateMessage = ''

  // 1. Update Email if it changed
  if (email && email !== user.email) {
    const { error: emailError } = await supabase.auth.updateUser({ email: email })
    if (emailError) {
      return { error: emailError.message }
    }
    emailUpdateMessage = 'We sent a verification link to your new email. Please verify it for the change to take effect.'
  }

  // 2. Update User Meta Data (Name & Phone)
  const { error: metaError } = await supabase.auth.updateUser({
    data: {
      first_name: firstName,
      last_name: lastName,
      phone: phone
    }
  })

  if (metaError) {
    return { error: metaError.message }
  }

  revalidatePath('/profile')
  
  return { 
    success: 'Profile updated successfully!', 
    emailMessage: emailUpdateMessage 
  }
}
