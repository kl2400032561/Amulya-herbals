'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const identifier = (formData.get('identifier') as string || formData.get('email') as string || '').trim()
  const password = formData.get('password') as string

  if (!identifier || !password) {
    return { error: 'Please enter your email or mobile number and password.' }
  }

  const cleanNum = identifier.replace(/[\s-]/g, '')
  const isPhone = /^[0-9+]{8,15}$/.test(cleanNum)

  let error;
  if (isPhone) {
    let formattedPhone = cleanNum
    if (!formattedPhone.startsWith('+')) {
      formattedPhone = `+91${formattedPhone.replace(/^0+/, '')}`
    }
    const res = await supabase.auth.signInWithPassword({
      phone: formattedPhone,
      password: password,
    })
    error = res.error
    if (error && error.message.includes('Phone logins are disabled')) {
      return { error: 'Phone login is disabled in your Supabase project. Please enable the Phone provider in Supabase Dashboard -> Auth -> Providers.' }
    }
  } else {
    const res = await supabase.auth.signInWithPassword({
      email: identifier,
      password: password,
    })
    error = res.error
  }

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/', 'layout')
  redirect('/shop')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const phone = formData.get('phone') as string
  const password = formData.get('password') as string

  let formattedPhone = phone ? phone.replace(/[\s-]/g, '') : ''
  if (formattedPhone && !formattedPhone.startsWith('+')) {
    formattedPhone = `+91${formattedPhone.replace(/^0+/, '')}`
  }

  const signupData: any = {
    password: password,
    options: {
      data: {
        first_name: formData.get('firstName') as string,
        last_name: formData.get('lastName') as string,
        phone_number: formattedPhone || undefined,
      }
    }
  }

  if (email && email.includes('@')) {
    signupData.email = email
  } else if (formattedPhone) {
    signupData.phone = formattedPhone
  } else {
    return { error: 'Please provide a valid email or phone number.' }
  }

  const { error } = await supabase.auth.signUp(signupData)

  if (error) {
    return { error: error.message }
  }

  redirect('/login?message=Account created successfully! Please sign in.')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  
  revalidatePath('/', 'layout')
  redirect('/')
}

export async function requestPasswordReset(formData: FormData) {
  const supabase = await createClient()
  const email = formData.get('email') as string
  const headersList = await headers()
  const origin = headersList.get('origin') || 'http://localhost:3000'

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/api/auth/callback?next=/update-password`,
  })

  if (error) {
    return { error: error.message }
  }

  return { success: "Password reset instructions have been sent to your email." }
}

export async function updatePassword(formData: FormData) {
  const supabase = await createClient()
  const password = formData.get('password') as string

  const { error } = await supabase.auth.updateUser({
    password: password
  })

  if (error) {
    return { error: error.message }
  }

  // Log them out and force them to log in with new password
  await supabase.auth.signOut()
  redirect('/login?message=Password updated successfully. Please log in with your new password.')
}
