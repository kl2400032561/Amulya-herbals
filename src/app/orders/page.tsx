import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { PackageOpen } from 'lucide-react'

export const metadata = {
  title: 'Order History | Amulya Herbals',
}

export default async function OrdersPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?message=Please log in to view your orders.')
  }

  return (
    <div className="bg-[var(--color-ivory)] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-[var(--color-primary)]/10 p-4 rounded-full">
            <PackageOpen className="w-8 h-8 text-[var(--color-primary)]" />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-[var(--color-charcoal)]">Order History</h2>
            <p className="text-gray-500">View and track your past orders</p>
          </div>
        </div>

        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
          <PackageOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-500 mb-6">Looks like you haven't placed any orders yet. Start shopping to fill this up!</p>
          <a href="/shop" className="inline-block px-8 py-3 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary)]/90 transition-colors">
            Start Shopping
          </a>
        </div>
      </div>
    </div>
  )
}
