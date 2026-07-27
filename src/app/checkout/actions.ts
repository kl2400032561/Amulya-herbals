'use server'

import { createClient } from '@/lib/supabase/server'
import { sendOrderConfirmationEmail } from '@/lib/email'

interface OrderItemPayload {
  id: string
  name?: string
  quantity: number
  price: number
}

interface CreateOrderPayload {
  name: string
  email: string
  phone: string
  street: string
  city: string
  district?: string
  state: string
  pinCode: string
  totalAmount: number
  items: OrderItemPayload[]
}

export async function createOrder(payload: CreateOrderPayload) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    const shippingInfo = {
      userId: user?.id || null,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      street: payload.street,
      city: payload.city,
      district: payload.district || '',
      state: payload.state,
      pinCode: payload.pinCode,
    }

    // Insert Order without strictly requiring public.users record
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert([{
        user_id: null,
        status: 'pending',
        total_amount: payload.totalAmount,
        payment_id: `COD:${JSON.stringify(shippingInfo)}`,
        address_id: null,
      }])
      .select()
      .single()

    if (orderError || !orderData) {
      console.error("Order creation error:", orderError)
      return { error: orderError?.message || 'Failed to place order' }
    }

    const orderNumber = `AH-${orderData.id.slice(0, 8).toUpperCase()}`

    // Insert Order Items
    if (payload.items && payload.items.length > 0) {
      const orderItemsToInsert = payload.items.map(item => ({
        order_id: orderData.id,
        product_id: item.id,
        quantity: item.quantity,
        price_at_time: item.price,
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItemsToInsert)

      if (itemsError) {
        console.error("Order items creation error:", itemsError)
      }
    }

    // Send Confirmation Email
    const fullAddress = `${payload.street}, ${payload.city}, ${payload.district ? `${payload.district}, ` : ''}${payload.state} - ${payload.pinCode}`
    await sendOrderConfirmationEmail({
      orderNumber,
      customerName: payload.name,
      customerEmail: payload.email,
      customerPhone: payload.phone,
      shippingAddress: fullAddress,
      totalAmount: payload.totalAmount,
      items: payload.items.map(i => ({
        name: i.name || 'Ayurvedic Herbal Product',
        quantity: i.quantity,
        price: i.price
      }))
    })

    return { 
      success: true, 
      orderId: orderData.id,
      orderNumber 
    }

  } catch (err: any) {
    console.error("Unexpected error placing order:", err)
    return { error: err.message || 'An unexpected error occurred.' }
  }
}
