import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { addToCart } = useApp();
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product);
    // Simple feedback
    e.currentTarget.textContent = '✓ Added';
    setTimeout(() => { if (e.currentTarget) e.currentTarget.innerHTML = '<span style="display:flex;align-items:center;gap:6px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>Add to Cart</span>'; }, 1500);
  };

  return (
    <Link to={`/products/${product._id || product.id}`} className="card" style={{ display: 'block', cursor: 'pointer' }}>
      <div style={{ position: 'relative', overflow: 'hidden', height: 200 }}>
        <img
          src={product.images?.[0]?.url || product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        {discount > 0 && (
          <div style={{
            position: 'absolute', top: 12, left: 12,
            background: 'var(--orange)', color: 'white',
            padding: '3px 10px', borderRadius: 99, fontSize: 12, fontWeight: 800
          }}>
            -{discount}%
          </div>
        )}
        {product.featured && (
          <div style={{
            position: 'absolute', top: 12, right: 12,
            background: 'var(--navy)', color: 'white',
            padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700
          }}>
            Featured
          </div>
        )}
      </div>

      <div style={{ padding: '16px' }}>
        <div style={{ fontSize: 11, color: 'var(--orange)', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>
          {product.category}
        </div>
        <h3 style={{ fontSize: 15, fontWeight: 800, color: 'var(--navy)', marginBottom: 8, lineHeight: 1.3 }}>
          {product.name}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 2 }}>
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={12} fill={s <= Math.round(product.rating) ? '#F59E0B' : 'none'} color={s <= Math.round(product.rating) ? '#F59E0B' : '#D1D5DB'} />
            ))}
          </div>
          <span style={{ fontSize: 12, color: 'var(--gray-600)' }}>{product.rating} ({product.reviews})</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, color: 'var(--navy)' }}>₹{product.price.toLocaleString()}</div>
            {product.originalPrice && (
              <div style={{ fontSize: 12, color: 'var(--gray-400)', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</div>
            )}
          </div>
          <button
            onClick={handleAdd}
            className="btn btn-primary btn-sm"
            style={{ padding: '8px 14px', fontSize: 12 }}
          >
            <ShoppingCart size={14} />Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
