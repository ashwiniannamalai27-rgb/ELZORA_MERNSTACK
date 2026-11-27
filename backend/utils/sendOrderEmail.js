require('dotenv').config();
const nodemailer = require('nodemailer');

const sendOrderConfirmationEmail = async ({ toEmail, customerName, order }) => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    throw new Error(`Missing .env variables -> EMAIL_USER: ${user}, EMAIL_PASS: ${pass ? 'SET' : 'MISSING'}`);
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });

  const itemsRows = order.items
    .map(
      (item) => `
        <tr>
          <td style="padding: 10px 8px; border-bottom: 1px solid #f0e6e4; color: #2c181d;">
            ${item.name} <span style="color: #7a6669;">× ${item.quantity}</span>
          </td>
          <td style="padding: 10px 8px; border-bottom: 1px solid #f0e6e4; text-align: right; font-weight: 600; color: #2c181d;">
            ₹${(item.price * item.quantity).toLocaleString('en-IN')}
          </td>
        </tr>
      `
    )
    .join('');

  const html = `
    <div style="font-family: system-ui, -apple-system, sans-serif; background-color: #fff8f1; padding: 20px;">
      <div style="max-width: 600px; margin: auto; background-color: #ffffff; border: 1px solid #eadfd5; border-radius: 12px; padding: 28px;">
        <h2 style="margin: 0; font-family: Georgia, serif; letter-spacing: 3px; color: #5b1f2d;">
          ELZORA
        </h2>
        <p style="margin: 2px 0 20px; font-size: 11px; letter-spacing: 1.5px; color: #7a6669; text-transform: uppercase;">
          The Art of Everyday Living
        </p>

        <p style="font-size: 15px; color: #2c181d;">
          Hi <strong>${customerName || 'Valued Customer'}</strong>,
        </p>
        <p style="font-size: 15px; color: #2c181d; line-height: 1.6;">
          Thank you for shopping with <strong>ELZORA</strong>! Your Cash on Delivery order is confirmed.
        </p>

        <div style="background-color: #fbf5f4; border-radius: 8px; padding: 14px 16px; margin: 18px 0; font-size: 14px;">
          <p style="margin: 0 0 6px;"><strong>Order ID:</strong> ${order.orderNumber}</p>
          <p style="margin: 0 0 6px;"><strong>Payment Method:</strong> ${order.paymentMethod}</p>
          <p style="margin: 0;"><strong>Delivery Address:</strong> ${order.deliveryAddress}</p>
        </div>

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse; font-size: 14px; margin: 16px 0;">
          <thead>
            <tr>
              <th style="text-align: left; padding: 8px; border-bottom: 2px solid #d5a9a7; color: #5b1f2d;">Item</th>
              <th style="text-align: right; padding: 8px; border-bottom: 2px solid #d5a9a7; color: #5b1f2d;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${itemsRows}
          </tbody>
        </table>

        <p style="text-align: right; font-size: 16px; font-weight: 700; color: #5b1f2d; margin: 16px 0 24px;">
          Total Payable on Delivery: ₹${order.totalAmount.toLocaleString('en-IN')}
        </p>

        <p style="font-size: 14px; color: #7a6669; margin: 0;">
          Warm regards,<br />
          <strong style="color: #2c181d;">The ELZORA Team</strong>
        </p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"ELZORA" <${user}>`,
    to: toEmail,
    subject: `Order Confirmed (${order.orderNumber}) – ELZORA`,
    html,
  });
};

module.exports = sendOrderConfirmationEmail;