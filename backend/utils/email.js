const nodemailer = require('nodemailer');

const createTransporter = () => nodemailer.createTransport({
  host:   process.env.EMAIL_HOST || 'smtp.gmail.com',
  port:   parseInt(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ─── Order Confirmation to Customer ─────────────────────────────────────────
const sendOrderConfirmation = async (order, userEmail, userName) => {
  if (!process.env.EMAIL_USER) return;
  const transporter = createTransporter();

  const itemsHtml = order.items.map(item => `
    <tr>
      <td style="padding:10px;border-bottom:1px solid #eee;">
        <img src="${item.image}" width="50" height="50" style="border-radius:6px;vertical-align:middle;margin-right:10px;"/>
        ${item.name}
      </td>
      <td style="padding:10px;border-bottom:1px solid #eee;text-align:center;">${item.quantity}</td>
      <td style="padding:10px;border-bottom:1px solid #eee;text-align:right;">₹${(item.price * item.quantity).toLocaleString()}</td>
    </tr>
  `).join('');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#fff;">
      <div style="background:#0D1B40;padding:28px;text-align:center;">
        <h1 style="color:#F07120;margin:0;font-size:28px;">HARI SIRI</h1>
        <p style="color:rgba(255,255,255,0.7);margin:4px 0 0;font-size:12px;letter-spacing:2px;">MAKE LIFE EASIER</p>
      </div>
      <div style="padding:32px;">
        <h2 style="color:#0D1B40;">Order Confirmed! 🎉</h2>
        <p>Hi ${userName},</p>
        <p>Thank you for shopping with Hari Siri. Your order has been placed successfully.</p>
        <div style="background:#FFF3E8;border-radius:8px;padding:16px;margin:20px 0;">
          <strong>Order ID:</strong> ${order._id}<br>
          <strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString('en-IN', { day:'numeric',month:'long',year:'numeric' })}<br>
          <strong>Payment:</strong> ${order.paymentMethod?.toUpperCase()}
        </div>
        <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eee;border-radius:8px;overflow:hidden;">
          <thead>
            <tr style="background:#f9fafb;">
              <th style="padding:12px;text-align:left;font-size:13px;color:#6B7280;">Product</th>
              <th style="padding:12px;text-align:center;font-size:13px;color:#6B7280;">Qty</th>
              <th style="padding:12px;text-align:right;font-size:13px;color:#6B7280;">Amount</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
          <tfoot>
            <tr>
              <td colspan="2" style="padding:14px;font-weight:bold;color:#0D1B40;">Total</td>
              <td style="padding:14px;font-weight:bold;color:#0D1B40;text-align:right;">₹${order.totalAmount?.toLocaleString()}</td>
            </tr>
          </tfoot>
        </table>
        <div style="margin-top:24px;padding:16px;background:#f9fafb;border-radius:8px;">
          <strong>Delivery Address:</strong><br>
          ${order.shippingAddress?.line1}, ${order.shippingAddress?.city}<br>
          ${order.shippingAddress?.state} - ${order.shippingAddress?.pincode}
        </div>
        <p style="margin-top:24px;color:#6B7280;font-size:14px;">
          Questions? Reply to this email or WhatsApp us at +91 98765 43210
        </p>
      </div>
      <div style="background:#f9fafb;padding:20px;text-align:center;color:#9CA3AF;font-size:12px;">
        © 2024 Hari Siri · Tirupati, Andhra Pradesh · Since 1989
      </div>
    </div>
  `;

  await transporter.sendMail({
    from:    process.env.EMAIL_FROM || 'Hari Siri <noreply@harisiri.com>',
    to:      userEmail,
    subject: `Order Confirmed ✅ - ${order._id} | Hari Siri`,
    html,
  });
};

// ─── New Order Alert to Admin ────────────────────────────────────────────────
const sendAdminOrderAlert = async (order, userEmail, userName) => {
  if (!process.env.EMAIL_USER) return;
  const transporter = createTransporter();

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <div style="background:#0D1B40;padding:20px;text-align:center;">
        <h2 style="color:#F07120;margin:0;">🛒 New Order Received!</h2>
      </div>
      <div style="padding:24px;">
        <table width="100%" style="border-collapse:collapse;">
          <tr><td style="padding:8px 0;color:#6B7280;width:140px;">Order ID</td><td style="padding:8px 0;font-weight:bold;">${order._id}</td></tr>
          <tr><td style="padding:8px 0;color:#6B7280;">Customer</td><td style="padding:8px 0;">${userName} (${userEmail})</td></tr>
          <tr><td style="padding:8px 0;color:#6B7280;">Phone</td><td style="padding:8px 0;">${order.shippingAddress?.phone || '—'}</td></tr>
          <tr><td style="padding:8px 0;color:#6B7280;">Amount</td><td style="padding:8px 0;font-weight:bold;color:#F07120;font-size:18px;">₹${order.totalAmount?.toLocaleString()}</td></tr>
          <tr><td style="padding:8px 0;color:#6B7280;">Payment</td><td style="padding:8px 0;">${order.paymentMethod?.toUpperCase()}</td></tr>
          <tr><td style="padding:8px 0;color:#6B7280;">Address</td><td style="padding:8px 0;">${order.shippingAddress?.line1}, ${order.shippingAddress?.city} - ${order.shippingAddress?.pincode}</td></tr>
        </table>
        <div style="margin-top:20px;">
          <strong>Items:</strong><br>
          ${order.items?.map(i => `• ${i.name} × ${i.quantity} = ₹${(i.price * i.quantity).toLocaleString()}`).join('<br>')}
        </div>
        <a href="${process.env.CLIENT_URL}/admin" style="display:inline-block;margin-top:20px;background:#0D1B40;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">
          View in Admin Panel →
        </a>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from:    process.env.EMAIL_FROM,
    to:      process.env.ADMIN_EMAIL,
    subject: `🛒 New Order ₹${order.totalAmount?.toLocaleString()} from ${userName}`,
    html,
  });
};

// ─── Welcome Email ───────────────────────────────────────────────────────────
const sendWelcomeEmail = async (email, name) => {
  if (!process.env.EMAIL_USER) return;
  const transporter = createTransporter();

  await transporter.sendMail({
    from:    process.env.EMAIL_FROM,
    to:      email,
    subject: `Welcome to Hari Siri, ${name}! 🎉`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;">
        <div style="background:#0D1B40;padding:24px;text-align:center;">
          <h1 style="color:#F07120;margin:0;">HARI SIRI</h1>
          <p style="color:rgba(255,255,255,0.6);margin:4px 0 0;font-size:12px;letter-spacing:2px;">MAKE LIFE EASIER</p>
        </div>
        <div style="padding:28px;">
          <h2 style="color:#0D1B40;">Welcome, ${name}! 👋</h2>
          <p>Your account has been created successfully. You can now:</p>
          <ul>
            <li>Browse and purchase our quality kitchen products</li>
            <li>Track your orders</li>
            <li>Get exclusive deals and offers</li>
          </ul>
          <a href="${process.env.CLIENT_URL}/products" style="display:inline-block;background:#F07120;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;margin-top:12px;">
            Start Shopping →
          </a>
        </div>
        <div style="background:#f9fafb;padding:16px;text-align:center;color:#9CA3AF;font-size:12px;">
          © 2024 Hari Siri · Since 1989
        </div>
      </div>
    `
  });
};

module.exports = { sendOrderConfirmation, sendAdminOrderAlert, sendWelcomeEmail };
