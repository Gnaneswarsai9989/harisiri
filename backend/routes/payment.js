const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const Razorpay = require('razorpay');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const { sendOrderConfirmation, sendAdminOrderAlert } = require('../utils/email');

// Initialize Razorpay
const getRazorpay = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error('Razorpay credentials not configured');
  }
  return new Razorpay({
    key_id:     process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

// POST /api/payment/create-order — Create Razorpay order
router.post('/create-order', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    if (!items?.length) return res.status(400).json({ success: false, message: 'No items in order' });

    // Validate products and calculate total
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId || item.id);
      if (!product) return res.status(404).json({ success: false, message: `Product not found: ${item.id}` });
      if (product.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });
      }

      const price = product.price;
      subtotal += price * item.quantity;
      orderItems.push({
        product:  product._id,
        name:     product.name,
        image:    product.images[0]?.url || '',
        price,
        quantity: item.quantity,
      });
    }

    const deliveryFee = 0; // Free delivery
    const totalAmount = subtotal + deliveryFee;

    // Create order in DB first
    const order = await Order.create({
      user:          req.user._id,
      userName:      req.user.name,
      userEmail:     req.user.email,
      items:         orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'razorpay',
      paymentStatus: 'pending',
      subtotal,
      deliveryFee,
      totalAmount,
    });

    // For COD — complete immediately
    if (paymentMethod === 'cod') {
      order.paymentStatus = 'pending';
      order.status = 'processing';
      await order.save();

      // Reduce stock
      for (const item of orderItems) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -item.quantity, sold: item.quantity }
        });
      }

      sendOrderConfirmation(order, req.user.email, req.user.name).catch(console.error);
      sendAdminOrderAlert(order, req.user.email, req.user.name).catch(console.error);

      return res.json({ success: true, order, paymentMethod: 'cod' });
    }

    // For online payment — create Razorpay order
    const razorpay = getRazorpay();
    const rzpOrder = await razorpay.orders.create({
      amount:   totalAmount * 100, // paise
      currency: 'INR',
      receipt:  order._id.toString(),
      notes:    { orderId: order._id.toString(), userId: req.user._id.toString() }
    });

    order.razorpayOrderId = rzpOrder.id;
    await order.save();

    res.json({
      success: true,
      orderId:        order._id,
      razorpayOrderId: rzpOrder.id,
      amount:         totalAmount * 100,
      currency:       'INR',
      keyId:          process.env.RAZORPAY_KEY_ID,
      prefill: {
        name:    req.user.name,
        email:   req.user.email,
        contact: req.user.phone || shippingAddress?.phone,
      }
    });
  } catch (err) {
    console.error('Payment error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/payment/verify — Verify Razorpay payment signature
router.post('/verify', protect, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    // Verify signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment verification failed' });
    }

    // Update order
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    order.paymentStatus      = 'paid';
    order.status             = 'processing';
    order.razorpayPaymentId  = razorpay_payment_id;
    order.razorpaySignature  = razorpay_signature;
    await order.save();

    // Reduce stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity, sold: item.quantity }
      });
    }

    // Send emails
    sendOrderConfirmation(order, req.user.email, req.user.name).catch(console.error);
    sendAdminOrderAlert(order, req.user.email, req.user.name).catch(console.error);

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/payment/key — Get Razorpay key (public)
router.get('/key', (req, res) => {
  res.json({ keyId: process.env.RAZORPAY_KEY_ID || '' });
});

module.exports = router;
