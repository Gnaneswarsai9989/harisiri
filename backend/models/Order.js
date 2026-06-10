const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName:  String,
  userEmail: String,

  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name:     String,
    image:    String,
    price:    Number,
    quantity: Number,
  }],

  shippingAddress: {
    name:    String,
    phone:   String,
    line1:   String,
    city:    String,
    state:   String,
    pincode: String,
  },

  paymentMethod:  { type: String, enum: ['upi', 'card', 'cod', 'razorpay'], default: 'cod' },
  paymentStatus:  { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  razorpayOrderId:   String,
  razorpayPaymentId: String,
  razorpaySignature: String,

  status: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },

  subtotal:     Number,
  deliveryFee:  { type: Number, default: 0 },
  totalAmount:  Number,

  notes:        String,
  trackingId:   String,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
