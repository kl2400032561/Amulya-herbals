import { createClient } from '@/lib/supabase/server'
import { markMessageAsRead } from '../contact/actions'
import { Mail, MailOpen } from 'lucide-react'

export const metadata = {
  title: 'Admin Messages | Amulya Herbals',
}

export default async function AdminMessagesPage() {
  const supabase = await createClient()
  
  // Fetch messages, newest first
  const { data: messages, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })

  if (error && error.code !== '42P01') { // Ignore table doesn't exist error for first load
    console.error("Error fetching messages:", error)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Inbox</h1>
        <p className="text-gray-500 mt-2">Manage your customer inquiries and messages.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {(!messages || messages.length === 0) ? (
          <div className="p-12 text-center text-gray-500">
            <Mail className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Your inbox is empty. No messages yet!</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {messages.map((msg) => (
              <div key={msg.id} className={`p-6 transition-colors ${msg.is_read ? 'bg-white' : 'bg-blue-50/30'}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {msg.first_name} {msg.last_name}
                      </h3>
                      {!msg.is_read && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      <a href={`mailto:${msg.email}`} className="hover:underline">{msg.email}</a>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      {new Date(msg.created_at).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 mt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Subject: {msg.subject}</p>
                  <p className="text-gray-700 whitespace-pre-wrap">{msg.message}</p>
                </div>

                {!msg.is_read && (
                  <form action={markMessageAsRead.bind(null, msg.id)} className="mt-4 flex justify-end">
                    <button type="submit" className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-4 py-2 rounded-md hover:bg-blue-100 transition-colors">
                      <MailOpen className="w-4 h-4" />
                      Mark as Read
                    </button>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
