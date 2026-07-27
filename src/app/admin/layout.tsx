import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminSidebar } from './AdminSidebar'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?message=Please log in to access the admin dashboard.')
  }

  const adminEmails = (process.env.ADMIN_EMAILS || '').split(',').map(e => e.trim().toLowerCase())
  const userEmail = user.email?.toLowerCase() || ''

  if (!adminEmails.includes(userEmail)) {
    redirect('/shop?error=Unauthorized. Admin access only.')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row pt-24">
      <AdminSidebar />
      {/* Main Content */}
      <div className="flex-1 p-8">
        {children}
      </div>
    </div>
  )
}
