'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitContactMessage(formData: FormData) {
  const supabase = await createClient()

  const data = {
    first_name: formData.get('firstName') as string,
    last_name: formData.get('lastName') as string,
    email: formData.get('email') as string,
    subject: formData.get('subject') as string,
    message: formData.get('message') as string,
  }

  const { error } = await supabase
    .from('contact_messages')
    .insert([data])

  if (error) {
    console.error("Error inserting message:", error)
    return { error: 'Failed to send message. Please try again later.' }
  }

  return { success: true }
}

export async function markMessageAsRead(messageId: string) {
  const supabase = await createClient()

  await supabase
    .from('contact_messages')
    .update({ is_read: true })
    .eq('id', messageId)

  revalidatePath('/admin')
}
