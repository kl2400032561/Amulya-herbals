export interface EmailOrderDetails {
  orderNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: string
  totalAmount: number
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
}

export async function sendOrderConfirmationEmail(details: EmailOrderDetails) {
  const itemsHtml = details.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #eeeeee; font-size: 14px; color: #333333;">${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eeeeee; font-size: 14px; color: #666666; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eeeeee; font-size: 14px; color: #2d5a27; font-weight: bold; text-align: right;">Rs. ${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `
    )
    .join('')

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Order Confirmed - Amulya Herbals</title>
    </head>
    <body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9f8f3; margin: 0; padding: 40px 10px;">
      <div style="max-w: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #eaeaea;">
        
        <!-- Header -->
        <div style="background-color: #2d5a27; padding: 32px; text-align: center; color: #ffffff;">
          <h1 style="margin: 0; font-size: 26px; font-family: Georgia, serif; letter-spacing: 1px;">Amulya Herbals</h1>
          <p style="margin: 6px 0 0 0; font-size: 13px; color: #d1e2c4; text-transform: uppercase; letter-spacing: 2px;">Order Confirmed</p>
        </div>

        <!-- Body -->
        <div style="padding: 32px;">
          <div style="background-color: #f0f7ed; border-radius: 12px; padding: 20px; text-align: center; margin-bottom: 24px; border: 1px solid #d4e6cd;">
            <p style="margin: 0 0 4px 0; color: #2d5a27; font-weight: bold; font-size: 18px;">YOUR ORDER HAS BEEN CONFIRMED!</p>
            <p style="margin: 0; font-size: 14px; color: #555555;">Order ID: <strong>${details.orderNumber}</strong></p>
          </div>

          <p style="font-size: 15px; color: #444444; line-height: 1.6;">
            Dear <strong>${details.customerName}</strong>,<br>
            Thank you for shopping with Amulya Herbals! We have received your Cash on Delivery order and our team is preparing it for shipment.
          </p>

          <!-- Order Items Table -->
          <h3 style="font-size: 16px; font-family: Georgia, serif; color: #2d5a27; border-bottom: 2px solid #2d5a27; padding-bottom: 8px; margin-top: 28px;">
            Order Summary
          </h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <thead>
              <tr style="background-color: #f5f5f5;">
                <th style="padding: 10px 12px; text-align: left; font-size: 12px; color: #777777; text-transform: uppercase;">Item</th>
                <th style="padding: 10px 12px; text-align: center; font-size: 12px; color: #777777; text-transform: uppercase;">Qty</th>
                <th style="padding: 10px 12px; text-align: right; font-size: 12px; color: #777777; text-transform: uppercase;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <!-- Total -->
          <div style="text-align: right; margin-top: 16px; padding-top: 12px; border-top: 2px solid #eeeeee;">
            <p style="font-size: 18px; font-weight: bold; color: #2d5a27; margin: 0;">
              Total Amount (COD): Rs. ${details.totalAmount.toFixed(2)}
            </p>
          </div>

          <!-- Shipping Details -->
          <h3 style="font-size: 16px; font-family: Georgia, serif; color: #2d5a27; border-bottom: 2px solid #2d5a27; padding-bottom: 8px; margin-top: 28px;">
            Delivery Details
          </h3>
          <div style="background-color: #fafafa; border-radius: 8px; padding: 16px; border: 1px solid #eeeeee; font-size: 14px; color: #555555; line-height: 1.6;">
            <strong style="color: #333333;">${details.customerName}</strong><br>
            📞 ${details.customerPhone}<br>
            📍 ${details.shippingAddress}<br>
            💳 <strong>Payment Method:</strong> Cash on Delivery (COD)
          </div>

          <p style="font-size: 13px; color: #888888; text-align: center; margin-top: 32px; border-top: 1px solid #eeeeee; padding-top: 20px;">
            If you have any questions, reply to this email or contact us at <a href="mailto:support@amulyaherbals.com" style="color: #2d5a27;">support@amulyaherbals.com</a>.<br>
            © Amulya Herbals — Pure Ayurvedic Wellness.
          </p>
        </div>
      </div>
    </body>
    </html>
  `

  const apiKey = process.env.RESEND_API_KEY

  if (apiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          from: 'Amulya Herbals <orders@amulyaherbals.com>',
          to: [details.customerEmail],
          subject: `Your Order HAS BEEN Confirmed! #${details.orderNumber}`,
          html: htmlContent,
        }),
      })

      const resData = await response.json()
      console.log('--- RESEND EMAIL RESPONSE ---', resData)
      return { success: true, emailSent: true }
    } catch (err) {
      console.error('Error sending email via Resend:', err)
    }
  } else {
    console.log('--- EMAIL NOTIFICATION TRIGGERED ---')
    console.log(`To: ${details.customerEmail}`)
    console.log(`Subject: Your Order HAS BEEN Confirmed! #${details.orderNumber}`)
    console.log(`Customer: ${details.customerName}`)
    console.log(`Total: Rs. ${details.totalAmount}`)
    console.log('------------------------------------')
  }

  return { success: true, emailSent: false }
}
