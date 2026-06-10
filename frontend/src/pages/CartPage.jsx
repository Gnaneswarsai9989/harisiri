import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQty, cartTotal, currentUser } = useApp();
  const navigate = useNavigate();

  if (cart.length === 0) return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 40 }}>
      <div style={{ fontSize: 64 }}>🛒</div>
      <h2 style={{ color: 'var(--navy)' }}>Your cart is empty</h2>
      <p style={{ color: 'var(--gray-600)' }}>Discover our quality kitchen products</p>
      <Link to="/products" className="btn btn-primary btn-lg">Start Shopping</Link>
    </div>
  );

  const handleCheckout = () => {
    if (!currentUser) { navigate('/login?redirect=/checkout'); return; }
    navigate('/checkout');
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Shopping Cart</h1>
          <p>{cart.length} item{cart.length > 1 ? 's' : ''} in your cart</p>
        </div>
      </div>

      <div className="container section-sm">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 32 }}>
          {/* Items */}
          <div>
            {cart.map(item => (
              <div key={item.id} style={{ background: 'white', borderRadius: 14, padding: 20, marginBottom: 16, display: 'flex', gap: 16, boxShadow: 'var(--shadow-sm)' }}>
                <Link to={`/products/${item.id}`}>
                  <img src={item.image} alt={item.name} style={{ width: 90, height: 90, borderRadius: 10, objectFit: 'cover' }} />
                </Link>
                <div style={{ flex: 1 }}>
                  <Link to={`/products/${item.id}`}>
                    <h4 style={{ color: 'var(--navy)', fontSize: 15, marginBottom: 4 }}>{item.name}</h4>
                  </Link>
                  <div style={{ color: 'var(--gray-600)', fontSize: 13, marginBottom: 12 }}>{item.category}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--gray-200)', borderRadius: 8, overflow: 'hidden' }}>
                      <button onClick={() => updateCartQty(item.id, item.quantity - 1)}
                        style={{ padding: '6px 10px', background: 'var(--gray-50)', border: 'none', cursor: 'pointer', display: 'flex' }}>
                        <Minus size={13} />
                      </button>
                      <span style={{ padding: '6px 12px', fontWeight: 800, fontSize: 14 }}>{item.quantity}</span>
                      <button onClick={() => updateCartQty(item.id, item.quantity + 1)}
                        style={{ padding: '6px 10px', background: 'var(--gray-50)', border: 'none', cursor: 'pointer', display: 'flex' }}>
                        <Plus size={13} />
                      </button>
                    </div>
                    <div style={{ fontWeight: 900, color: 'var(--navy)', fontSize: 17 }}>
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </div>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', display: 'flex', padding: 4 }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div>
            <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow)', position: 'sticky', top: 84 }}>
              <h3 style={{ color: 'var(--navy)', marginBottom: 20 }}>Order Summary</h3>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
                  <span style={{ color: 'var(--gray-600)' }}>{item.name.slice(0, 22)}... × {item.quantity}</span>
                  <span style={{ fontWeight: 700 }}>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--gray-200)', margin: '16px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: 'var(--gray-600)' }}>Subtotal</span>
                <span style={{ fontWeight: 700 }}>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: 'var(--gray-600)' }}>Delivery</span>
                <span style={{ fontWeight: 700, color: 'var(--success)' }}>FREE</span>
              </div>
              <div style={{ borderTop: '1px solid var(--gray-200)', margin: '16px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: 'var(--navy)' }}>Total</span>
                <span style={{ fontWeight: 900, fontSize: 20, color: 'var(--navy)' }}>₹{cartTotal.toLocaleString()}</span>
              </div>
              <button onClick={handleCheckout} className="btn btn-primary btn-full btn-lg">
                <ShoppingBag size={18} /> Proceed to Checkout <ArrowRight size={16} />
              </button>
              <Link to="/products" style={{ display: 'block', textAlign: 'center', marginTop: 12, fontSize: 14, color: 'var(--gray-600)', fontWeight: 600 }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){ .cart-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
