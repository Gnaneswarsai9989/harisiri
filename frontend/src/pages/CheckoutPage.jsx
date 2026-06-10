import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, Check, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiCreateOrder, apiVerifyPayment } from '../utils/api';
import { showToast } from '../components/Toast';

export default function CheckoutPage() {
  const { cart, cartTotal, currentUser, clearCart } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const [address, setAddress] = useState({
    name:    currentUser?.name || '',
    phone:   currentUser?.phone || '',
    line1:   '',
    city:    currentUser?.city || '',
    state:   '',
    pincode: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('razorpay');

  if (!currentUser) { navigate('/login?redirect=/checkout'); return null; }
  if (cart.length === 0 && !confirmedOrder) { navigate('/cart'); return null; }

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  const handlePlaceOrder = async () => {
    if (!address.name || !address.phone || !address.line1 || !address.city || !address.pincode) {
      showToast('Fill all address fields', 'error'); return;
    }

    setLoading(true);
    try {
      const orderPayload = {
        items: cart.map(i => ({ productId: i.id, quantity: i.quantity })),
        shippingAddress: address,
        paymentMethod,
      };

      const res = await apiCreateOrder(orderPayload);
      const data = res.data;

      if (paymentMethod === 'cod') {
        setConfirmedOrder(data.order);
        clearCart();
        setStep(3);
        setLoading(false);
        return;
      }

      // Razorpay online payment
      const options = {
        key:         data.keyId || process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount:      data.amount,
        currency:    data.currency,
        name:        'Hari Siri',
        description: 'Quality Kitchenware',
        image:       '',
        order_id:    data.razorpayOrderId,
        prefill:     data.prefill,
        theme:       { color: '#F07120' },
        handler: async (response) => {
          try {
            const verifyRes = await apiVerifyPayment({
              razorpay_order_id:   response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature:  response.razorpay_signature,
              orderId:             data.orderId,
            });
            setConfirmedOrder(verifyRes.data.order);
            clearCart();
            setStep(3);
          } catch (verifyErr) {
            showToast('Payment verification failed. Contact support.', 'error');
          }
        },
        modal: {
          ondismiss: () => showToast('Payment cancelled', 'warning')
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      showToast(err.response?.data?.message || 'Order failed. Try again.', 'error');
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container"><h1>Checkout</h1></div>
      </div>

      <div className="container section-sm">
        {/* Step indicators */}
        <div style={{ display: 'flex', marginBottom: 36, background: 'white', borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
          {[{ n: 1, label: 'Address' }, { n: 2, label: 'Payment' }, { n: 3, label: 'Confirmed' }].map(({ n, label }) => (
            <div key={n} style={{
              flex: 1, padding: '14px', textAlign: 'center', fontWeight: 700, fontSize: 14,
              background: step === n ? 'var(--navy)' : step > n ? 'var(--success)' : 'var(--gray-50)',
              color: step >= n ? 'white' : 'var(--gray-600)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
            }}>
              {step > n ? <Check size={14} /> : n}. {label}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32 }}>
          <div>
            {/* STEP 1 - Address */}
            {step === 1 && (
              <div style={{ background: 'white', borderRadius: 16, padding: 28, boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                  <MapPin size={20} color="var(--orange)" />
                  <h3 style={{ color: 'var(--navy)' }}>Delivery Address</h3>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input value={address.name} onChange={e => setAddress({ ...address, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} placeholder="+91 99999 99999" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Address Line 1 *</label>
                  <input value={address.line1} onChange={e => setAddress({ ...address, line1: e.target.value })} placeholder="House no, street, area" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City *</label>
                    <input value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} />
                  </div>
                </div>
                <div className="form-group" style={{ maxWidth: 200 }}>
                  <label>Pincode *</label>
                  <input value={address.pincode} onChange={e => setAddress({ ...address, pincode: e.target.value })} maxLength={6} />
                </div>
                <button onClick={() => setStep(2)} className="btn btn-primary btn-lg">
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* STEP 2 - Payment */}
            {step === 2 && (
              <div style={{ background: 'white', borderRadius: 16, padding: 28, boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                  <CreditCard size={20} color="var(--orange)" />
                  <h3 style={{ color: 'var(--navy)' }}>Payment Method</h3>
                </div>

                {[
                  { id: 'razorpay', icon: '💳', label: 'Online Payment', desc: 'UPI, Cards, NetBanking via Razorpay' },
                  { id: 'cod',      icon: '💵', label: 'Cash on Delivery', desc: 'Pay when you receive' },
                ].map(m => (
                  <div key={m.id} onClick={() => setPaymentMethod(m.id)}
                    style={{
                      border: `2px solid ${paymentMethod === m.id ? 'var(--orange)' : 'var(--gray-200)'}`,
                      borderRadius: 12, padding: '16px 18px', marginBottom: 12, cursor: 'pointer',
                      background: paymentMethod === m.id ? 'var(--orange-pale)' : 'white',
                      transition: 'all 0.2s'
                    }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', border: `3px solid ${paymentMethod === m.id ? 'var(--orange)' : 'var(--gray-300)'}`, background: paymentMethod === m.id ? 'var(--orange)' : 'white', flexShrink: 0 }} />
                      <span style={{ fontSize: 20 }}>{m.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--navy)' }}>{m.label}</div>
                        <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{m.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}

                {paymentMethod === 'razorpay' && (
                  <div style={{ background: 'var(--orange-pale)', borderRadius: 10, padding: 14, marginBottom: 16, fontSize: 13, color: 'var(--gray-700)' }}>
                    <Smartphone size={14} style={{ display: 'inline', marginRight: 6 }} />
                    Razorpay checkout will open after clicking Place Order. Supports PhonePe, GPay, Paytm, UPI, all cards.
                  </div>
                )}

                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <button onClick={() => setStep(1)} className="btn" style={{ background: 'var(--gray-100)', color: 'var(--gray-800)' }}>← Back</button>
                  <button onClick={handlePlaceOrder} disabled={loading} className="btn btn-primary btn-lg">
                    {loading ? 'Processing...' : paymentMethod === 'cod' ? `Place Order · ₹${cartTotal.toLocaleString()}` : `Pay ₹${cartTotal.toLocaleString()} →`}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 - Done */}
            {step === 3 && confirmedOrder && (
              <div style={{ background: 'white', borderRadius: 16, padding: 40, boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <Check size={36} color="var(--success)" />
                </div>
                <h2 style={{ color: 'var(--navy)', marginBottom: 8 }}>Order Confirmed! 🎉</h2>
                <p style={{ color: 'var(--gray-600)', marginBottom: 20 }}>
                  Thank you for shopping with Hari Siri. A confirmation email has been sent to <strong>{currentUser.email}</strong>
                </p>
                <div style={{ background: 'var(--gray-50)', borderRadius: 10, padding: '14px 24px', display: 'inline-block', marginBottom: 24 }}>
                  <div style={{ fontSize: 12, color: 'var(--gray-600)' }}>Order ID</div>
                  <div style={{ fontWeight: 900, color: 'var(--navy)', fontSize: 16 }}>{confirmedOrder._id}</div>
                </div>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                  <a href="/products" className="btn btn-primary">Continue Shopping</a>
                  <a href="/orders" className="btn btn-outline">View My Orders</a>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          {step < 3 && (
            <div style={{ background: 'white', borderRadius: 16, padding: 22, boxShadow: 'var(--shadow-sm)', height: 'fit-content', position: 'sticky', top: 84 }}>
              <h4 style={{ color: 'var(--navy)', marginBottom: 16 }}>Order Summary</h4>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                  <img src={item.image} alt={item.name} style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)' }}>{item.name.slice(0, 26)}...</div>
                    <div style={{ fontSize: 12, color: 'var(--gray-600)' }}>Qty: {item.quantity} · ₹{(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--gray-200)', paddingTop: 14, marginTop: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--gray-600)', fontSize: 13 }}>Delivery</span>
                  <span style={{ color: 'var(--success)', fontWeight: 700, fontSize: 13 }}>FREE</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 16, color: 'var(--navy)' }}>
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
