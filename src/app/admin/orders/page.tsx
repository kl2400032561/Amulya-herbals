import { createClient } from '@/lib/supabase/server'
import { updateOrderStatus } from './actions'
import { ShoppingBag, Truck, CheckCircle2, Clock, XCircle } from 'lucide-react'

export const metadata = {
  title: 'Manage Orders | Amulya Herbals Admin',
}

export default async function AdminOrdersPage() {
  const supabase = await createClient()

  // Fetch orders with order items and product info
  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        id,
        quantity,
        price_at_time,
        products (
          name
        )
      )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    console.error("Error fetching orders:", error)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Delivered</span>
      case 'shipped':
        return <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Shipped</span>
      case 'cancelled':
        return <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1"><XCircle className="w-3.5 h-3.5" /> Cancelled</span>
      default:
        return <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Pending</span>
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Orders</h1>
          <p className="text-gray-500 mt-2">Manage incoming Cash on Delivery orders & fulfillment.</p>
        </div>
      </div>

      {(!orders || orders.length === 0) ? (
        <div className="bg-white rounded-xl p-12 text-center text-gray-500 border border-gray-200">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="font-medium text-lg">No orders placed yet.</p>
          <p className="text-xs text-gray-400 mt-1">When customers place COD orders, they will show up here!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            let shipping: any = {}
            try {
              if (order.payment_id?.startsWith('COD:')) {
                shipping = JSON.parse(order.payment_id.replace('COD:', ''))
              }
            } catch (e) {
              // fallback
            }

            return (
              <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Order ID</span>
                    <h3 className="font-bold text-gray-900">AH-{order.id.slice(0, 8).toUpperCase()}</h3>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Placed On</span>
                    <p className="text-sm font-medium text-gray-700">
                      {new Date(order.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Status</span>
                    {getStatusBadge(order.status)}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Total Amount</span>
                    <p className="text-lg font-bold text-[var(--color-primary)]">Rs. {Number(order.total_amount).toFixed(2)}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Items */}
                  <div className="md:col-span-2 space-y-3 border-r md:border-gray-100 pr-4">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Ordered Items</h4>
                    <div className="space-y-2">
                      {order.order_items?.map((item: any) => (
                        <div key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg text-sm">
                          <div>
                            <span className="font-medium text-gray-800">{item.products?.name || 'Product'}</span>
                            <span className="text-xs text-gray-500 ml-2">x{item.quantity}</span>
                          </div>
                          <span className="font-semibold text-gray-700">Rs. {(item.price_at_time * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customer Info & Status Action */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Customer & Shipping Details</h4>
                      <div className="text-sm text-gray-700 space-y-1 bg-gray-50 p-4 rounded-lg">
                        <p className="font-bold text-gray-900">{shipping.name || 'Customer'}</p>
                        <p className="text-xs text-gray-600">📞 {shipping.phone || 'N/A'}</p>
                        <p className="text-xs text-gray-600">✉️ {shipping.email || 'N/A'}</p>
                        <p className="text-xs text-gray-600 mt-2">
                          📍 {shipping.street}, {shipping.city}, {shipping.district ? `${shipping.district}, ` : ''}{shipping.state} - {shipping.pinCode}
                        </p>
                      </div>
                    </div>

                    {/* Status Update Form */}
                    <div className="pt-2">
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Update Status</h4>
                      <form action={async (formData: FormData) => {
                        'use server'
                        const newStatus = formData.get('status') as string
                        await updateOrderStatus(order.id, newStatus)
                      }} className="flex items-center gap-2">
                        <select 
                          name="status"
                          defaultValue={order.status}
                          className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-[var(--color-primary)] flex-grow"
                        >
                          <option value="pending">Pending</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button type="submit" className="px-4 py-2 bg-[var(--color-primary)] text-white text-xs font-semibold rounded-lg hover:bg-opacity-90 transition-colors">
                          Save
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
