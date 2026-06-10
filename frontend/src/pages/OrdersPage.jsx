import React from 'react';
import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { useApp } from '../context/AppContext';

const STATUS_COLORS = {
  pending: { bg: '#FEF3C7', color: '#92400E' },
  processing: { bg: '#DBEAFE', color: '#1E40AF' },
  shipped: { bg: '#D1FAE5', color: '#065F46' },
  delivered: { bg: '#D1FAE5', color: '#065F46' },
  cancelled: { bg: '#FEE2E2', color: '#991B1B' },
};

export default function OrdersPage() {
  const { orders, currentUser } = useApp();
  const userOrders = orders.filter(o => o.userId === currentUser?.id);

  if (!currentUser) return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h2>Please sign in to view orders</h2>
      <Link to="/login" className="btn btn-primary" style={{ marginTop: 20 }}>Sign In</Link>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>My Orders</h1>
          <p>{userOrders.length} order{userOrders.length !== 1 ? 's' : ''} placed</p>
        </div>
      </div>

      <div className="container section-sm">
        {userOrders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <Package size={64} color="var(--gray-300)" style={{ marginBottom: 20 }} />
            <h3 style={{ color: 'var(--gray-600)' }}>No orders yet</h3>
            <p style={{ color: 'var(--gray-400)', marginBottom: 20 }}>Start shopping to see your orders here</p>
            <Link to="/products" className="btn btn-primary">Shop Now</Link>
          </div>
        ) : (
          <div>
            {userOrders.map(order => {
              const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending;
              return (
                <div key={order.id} style={{ background: 'white', borderRadius: 16, padding: 24, marginBottom: 16, boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                    <div>
                      <div style={{ fontWeight: 900, color: 'var(--navy)', fontSize: 16 }}>{order.id}</div>
                      <div style={{ color: 'var(--gray-500)', fontSize: 13 }}>{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ background: sc.bg, color: sc.color, padding: '4px 12px', borderRadius: 99, fontSize: 12, fontWeight: 700, textTransform: 'capitalize' }}>
                        {order.status}
                      </span>
                      <span style={{ fontWeight: 900, color: 'var(--navy)', fontSize: 16 }}>₹{order.total?.toLocaleString()}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {order.items?.map(item => (
                      <div key={item.id} style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'var(--gray-50)', borderRadius: 8, padding: '8px 12px' }}>
                        <img src={item.image} alt={item.name} style={{ width: 36, height: 36, borderRadius: 6, objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700 }}>{item.name.slice(0, 24)}...</div>
                          <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>Qty: {item.quantity}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
