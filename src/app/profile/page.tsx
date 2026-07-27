import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ProfileForm } from './ProfileForm'

export const metadata = {
  title: 'Profile Settings | Amulya Herbals',
}

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?message=Please log in to view your profile.')
  }

  return (
    <div className="bg-[var(--color-ivory)] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProfileForm 
          initialEmail={user.email || ''}
          initialFirstName={user.user_metadata?.first_name || ''}
          initialLastName={user.user_metadata?.last_name || ''}
          initialPhone={user.user_metadata?.phone || ''}
        />
      </div>
    </div>
  )
}
