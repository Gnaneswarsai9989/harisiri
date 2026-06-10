import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, MessageCircle, ShoppingBag, Star, ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { showToast } from '../components/Toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, addToCart, currentUser } = useApp();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find(p => p.id === id);
  const related = products.filter(p => p.id !== id && p.category === product?.category).slice(0, 4);

  if (!product) return (
    <div style={{ padding: '80px 20px', textAlign: 'center' }}>
      <h2>Product not found</h2>
      <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>Back to Products</Link>
    </div>
  );

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    showToast(`${product.name} added to cart!`);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyHariSiri = () => {
    if (!currentUser) {
      navigate('/login?redirect=/checkout');
      return;
    }
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const whatsappMsg = encodeURIComponent(
    `Hi Hari Siri! I'd like to buy:\n\nProduct: ${product.name}\nQty: ${quantity}\nPrice: ₹${(product.price * quantity).toLocaleString()}\n\nPlease share payment and delivery details. Thank you!`
  );
  const whatsappUrl = `https://wa.me/919876543210?text=${whatsappMsg}`;

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ background: 'var(--gray-50)', padding: '14px 0', borderBottom: '1px solid var(--gray-200)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: 'var(--gray-600)' }}>
            <Link to="/" style={{ color: 'var(--gray-600)' }}>Home</Link>
            <span>/</span>
            <Link to="/products" style={{ color: 'var(--gray-600)' }}>Products</Link>
            <span>/</span>
            <span style={{ color: 'var(--navy)', fontWeight: 700 }}>{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container section-sm">
        <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--gray-600)', fontWeight: 700, fontSize: 14, marginBottom: 24 }}>
          <ArrowLeft size={16} /> Back to Products
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          {/* Image */}
          <div>
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)', aspectRatio: '1', background: 'white' }}>
              <img src={product.images?.[0]?.url || product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Details */}
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <span className="badge badge-orange">{product.category}</span>
              {product.featured && <span className="badge badge-navy">Featured</span>}
            </div>

            <h1 style={{ fontSize: 28, color: 'var(--navy)', marginBottom: 12, lineHeight: 1.3 }}>{product.name}</h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{ display: 'flex', gap: 3 }}>
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16} fill={s <= Math.round(product.rating) ? '#F59E0B' : 'none'} color={s <= Math.round(product.rating) ? '#F59E0B' : '#D1D5DB'} />
                ))}
              </div>
              <span style={{ fontWeight: 700, color: 'var(--navy)' }}>{product.rating}</span>
              <span style={{ color: 'var(--gray-600)', fontSize: 14 }}>({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 20, padding: '16px', background: 'var(--orange-pale)', borderRadius: 12 }}>
              <span style={{ fontSize: 32, fontWeight: 900, color: 'var(--navy)' }}>₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span style={{ fontSize: 18, color: 'var(--gray-400)', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>
                  <span style={{ color: 'var(--success)', fontWeight: 800, fontSize: 15 }}>Save {discount}%</span>
                </>
              )}
            </div>

            <p style={{ color: 'var(--gray-600)', lineHeight: 1.7, marginBottom: 20 }}>{product.description}</p>

            {/* Features */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 800, color: 'var(--navy)', marginBottom: 10 }}>Key Features</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {product.features?.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'white', border: '1.5px solid var(--gray-200)', borderRadius: 8, padding: '6px 12px', fontSize: 13, fontWeight: 600 }}>
                    <Check size={13} color="var(--success)" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Stock */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: product.stock > 0 ? 'var(--success)' : '#EF4444' }} />
              <span style={{ fontSize: 14, fontWeight: 700, color: product.stock > 0 ? 'var(--success)' : '#EF4444' }}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <span style={{ fontWeight: 700, color: 'var(--navy)' }}>Quantity:</span>
              <div style={{ display: 'flex', alignItems: 'center', border: '2px solid var(--gray-200)', borderRadius: 8, overflow: 'hidden' }}>
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={{ padding: '8px 12px', background: 'var(--gray-50)', border: 'none', cursor: 'pointer', display: 'flex' }}>
                  <Minus size={14} />
                </button>
                <span style={{ padding: '8px 16px', fontWeight: 800, minWidth: 40, textAlign: 'center' }}>{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  style={{ padding: '8px 12px', background: 'var(--gray-50)', border: 'none', cursor: 'pointer', display: 'flex' }}>
                  <Plus size={14} />
                </button>
              </div>
              <span style={{ color: 'var(--gray-600)', fontSize: 14 }}>
                Total: <strong style={{ color: 'var(--navy)' }}>₹{(product.price * quantity).toLocaleString()}</strong>
              </span>
            </div>

            {/* BUY BUTTONS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <button onClick={handleAddToCart} className="btn btn-outline btn-full">
                {added ? <><Check size={16} /> Added to Cart!</> : <><ShoppingCart size={16} /> Add to Cart</>}
              </button>

              <button onClick={handleBuyHariSiri} className="btn btn-primary btn-full btn-lg">
                <ShoppingBag size={18} /> Buy on Hari Siri
              </button>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-full">
                <MessageCircle size={18} /> Buy on WhatsApp
              </a>

              {product.amazonLink && (
                <a href={product.amazonLink} target="_blank" rel="noopener noreferrer" className="btn btn-amazon btn-full">
                  <ShoppingBag size={18} /> Buy on Amazon
                </a>
              )}
            </div>

            <div style={{ marginTop: 16, padding: '12px', background: 'var(--gray-50)', borderRadius: 8, fontSize: 13, color: 'var(--gray-600)' }}>
              🔒 Secure payment · 📦 Fast shipping · ✅ Genuine product
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section" style={{ background: 'var(--gray-50)' }}>
          <div className="container">
            <div className="section-header">
              <div className="section-tag">More Like This</div>
              <h2>Related Products</h2>
            </div>
            <div className="grid-products">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      <style>{`@media(max-width:768px){ .product-detail-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
