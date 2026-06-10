import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, Star, Award, ChevronLeft, ChevronRight, Zap, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  { label: 'Cycles',                icon: '🚲', bg: 'linear-gradient(135deg,#FF6B3520,#FF6B3508)' },
  { label: 'Mobiles',               icon: '📱', bg: 'linear-gradient(135deg,#4ECDC420,#4ECDC408)' },
  { label: 'Electronics',           icon: '📺', bg: 'linear-gradient(135deg,#45B7D120,#45B7D108)' },
  { label: 'Home Appliances',       icon: '🏠', bg: 'linear-gradient(135deg,#96CEB420,#96CEB408)' },
  { label: 'Kitchen Appliances',    icon: '🍳', bg: 'linear-gradient(135deg,#F07120,#F0712008)'   },
  { label: 'Furniture',             icon: '🛋️', bg: 'linear-gradient(135deg,#DDA0DD20,#DDA0DD08)' },
  { label: 'Agricultural Motors',   icon: '⚙️', bg: 'linear-gradient(135deg,#98D8C820,#98D8C808)' },
  { label: 'PVC Pipes',             icon: '🔧', bg: 'linear-gradient(135deg,#F7DC6F20,#F7DC6F08)' },
  { label: 'Motor Spares',          icon: '🔩', bg: 'linear-gradient(135deg,#82E0AA20,#82E0AA08)' },
  { label: 'Agricultural Products', icon: '🌾', bg: 'linear-gradient(135deg,#FAD7A020,#FAD7A008)' },
];

const TRUST_ITEMS = [
  { icon: '🛡️', title: 'Genuine Products',  desc: 'ISI certified quality' },
  { icon: '🚚', title: 'Fast Delivery',      desc: 'Pan India shipping' },
  { icon: '⭐', title: '4.7★ Rated',         desc: '50,000+ happy customers' },
  { icon: '🏆', title: 'Since 1989',         desc: '35 years of trust' },
  { icon: '💬', title: 'After Sales Support',desc: 'Always here for you' },
];

export default function HomePage() {
  const { products, ads } = useApp();
  const featured   = products.filter(p => p.featured).slice(0, 4);
  const activeAds  = ads.filter(a => a.active);
  const [adIdx,    setAdIdx]    = useState(0);
  const [hoveredCat, setHoveredCat] = useState(null);

  useEffect(() => {
    if (activeAds.length < 2) return;
    const t = setInterval(() => setAdIdx(i => (i + 1) % activeAds.length), 4000);
    return () => clearInterval(t);
  }, [activeAds.length]);

  const currentAd = activeAds[adIdx];

  return (
    <div style={{ overflowX: 'hidden' }}>

      {/* ═══════════════ HERO ═══════════════ */}
      <section style={{
        background: '#0D1B40',
        minHeight: '88vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '80px 0',
      }}>
        {/* Animated background orbs */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(circle at 15% 50%, rgba(240,113,32,0.18) 0%, transparent 50%),
            radial-gradient(circle at 85% 20%, rgba(240,113,32,0.10) 0%, transparent 40%),
            radial-gradient(circle at 60% 90%, rgba(22,36,84,0.8) 0%, transparent 50%)
          `,
        }} />



        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            alignItems: 'center',
          }} className="hero-grid">

            {/* Left content */}
            <div>
              {/* Badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(240,113,32,0.15)',
                border: '1px solid rgba(240,113,32,0.3)',
                color: 'var(--orange)',
                padding: '7px 18px', borderRadius: 99,
                fontSize: 12, fontWeight: 800,
                letterSpacing: '1.5px', textTransform: 'uppercase',
                marginBottom: 28,
                backdropFilter: 'blur(8px)',
              }}>
                <Award size={13} /> Trusted Since 1989
              </div>

              {/* Headline */}
              <h1 style={{
                fontSize: 'clamp(38px, 5.5vw, 68px)',
                fontWeight: 900,
                lineHeight: 1.05,
                marginBottom: 16,
                color: 'white',
                letterSpacing: '-1px',
              }}>
                Your{' '}
                <span style={{
                  background: 'linear-gradient(135deg, var(--orange), var(--orange-light))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  One Stop
                </span>
                <br />
                <span style={{ color: 'white' }}>Shop</span>
              </h1>

              <p style={{
                fontSize: 18, color: 'rgba(255,255,255,0.55)',
                marginBottom: 10, fontWeight: 800, letterSpacing: '1px',
                textTransform: 'uppercase', fontSize: 13,
              }}>
                For All Your Needs · Make Life Easier
              </p>

              <p style={{
                color: 'rgba(255,255,255,0.65)',
                fontSize: 16, lineHeight: 1.8,
                marginBottom: 36, maxWidth: 460,
              }}>
                From kitchen essentials to electronics, cycles to agricultural equipment —
                Hari Siri delivers genuine quality across 10+ categories. Serving India since 1989.
              </p>

              {/* CTA Buttons */}
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 48, alignItems: 'center' }}>
                <Link to="/products" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '11px 26px',
                  borderRadius: 10,
                  background: 'var(--orange)',
                  color: 'white',
                  fontWeight: 800, fontSize: 14,
                  letterSpacing: '0.3px',
                  boxShadow: '0 0 0 0 rgba(240,113,32,0.5)',
                  animation: 'pulse-btn 2.5s infinite',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  position: 'relative', overflow: 'hidden',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 32px rgba(240,113,32,0.5)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = ''; }}
                >
                  Shop Now <ArrowRight size={18} />
                </Link>
                <Link to="/about" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '10px 24px',
                  borderRadius: 10,
                  background: 'transparent',
                  color: 'rgba(255,255,255,0.85)',
                  fontWeight: 700, fontSize: 14,
                  border: '1.5px solid rgba(255,255,255,0.25)',
                  backdropFilter: 'blur(8px)',
                  transition: 'all 0.22s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--orange)'; e.currentTarget.style.color = 'var(--orange)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
                >
                  Our Story
                </Link>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 0 }}>
                {[
                  { val: '35+', label: 'Years', sub: 'Experience' },
                  { val: '50K+', label: 'Happy', sub: 'Customers' },
                  { val: '10+', label: 'Product', sub: 'Categories' },
                ].map((stat, i) => (
                  <div key={stat.val} style={{
                    paddingRight: 28,
                    marginRight: 28,
                    borderRight: i < 2 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  }}>
                    <div style={{
                      fontSize: 'clamp(24px,4vw,34px)', fontWeight: 900,
                      background: 'linear-gradient(135deg, var(--orange), var(--orange-light))',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1,
                    }}>{stat.val}</div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, marginTop: 4, letterSpacing: '0.5px' }}>
                      {stat.label} {stat.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Cinematic Platform Visual */}
            <div className="hero-img-div" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

              {/* Outer glow ring */}
              <div style={{
                position: 'absolute',
                width: 460, height: 460,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(240,113,32,0.12) 0%, transparent 70%)',
                animation: 'float 6s ease-in-out infinite',
              }} />

              {/* Platform base glow */}
              <div style={{
                position: 'absolute',
                bottom: 20,
                width: 320, height: 60,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(240,113,32,0.5) 0%, rgba(20,180,180,0.25) 40%, transparent 70%)',
                filter: 'blur(16px)',
              }} />

              {/* Main product image — no border radius, cinematic crop */}
              <div style={{
                position: 'relative',
                width: '100%', maxWidth: 440,
                animation: 'float 5s ease-in-out infinite',
                zIndex: 2,
              }}>
                <img
                  src="/hero-product.png"
                  alt="Hari Siri Products"
                  style={{
                    width: '100%',
                    display: 'block',
                    borderRadius: 24,
                    filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.7)) drop-shadow(0 0 40px rgba(240,113,32,0.2))',
                  }}
                />
              </div>

              {/* Floating badge — top left */}
              <div style={{
                position: 'absolute', top: 30, left: -10, zIndex: 3,
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 14, padding: '12px 18px',
                animation: 'float 4s ease-in-out infinite 0.8s',
              }}>
                <div style={{ color: 'var(--orange)', fontWeight: 900, fontSize: 20, lineHeight: 1 }}>50K+</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, fontWeight: 600, marginTop: 3 }}>Happy Customers</div>
              </div>

              {/* Floating badge — bottom right */}
              <div style={{
                position: 'absolute', bottom: 40, right: -10, zIndex: 3,
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 14, padding: '12px 16px',
                animation: 'float 5s ease-in-out infinite 0.3s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 20 }}>⭐</span>
                  <div>
                    <div style={{ color: 'white', fontWeight: 800, fontSize: 13 }}>4.7 Rating</div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>Verified Reviews</div>
                  </div>
                </div>
              </div>

              {/* Floating badge — right */}
              <div style={{
                position: 'absolute', top: '45%', right: -18, zIndex: 3,
                background: 'rgba(240,113,32,0.15)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(240,113,32,0.3)',
                borderRadius: 12, padding: '10px 14px',
                animation: 'float 4.5s ease-in-out infinite 1.5s',
              }}>
                <div style={{ color: 'var(--orange)', fontWeight: 800, fontSize: 12 }}>10+ Categories</div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .hero-grid { grid-template-columns: 1fr !important; }
            .hero-img-div { display: none !important; }
          }
        `}</style>
      </section>

      {/* ═══════════════ TRUST STRIP ═══════════════ */}
      <section style={{
        background: 'white',
        borderBottom: '1px solid var(--gray-100)',
        padding: '0',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'flex',
          gap: 0,
          overflowX: 'auto',
        }}>
          {TRUST_ITEMS.map((item, i) => (
            <div key={item.title} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '20px 32px',
              borderRight: i < TRUST_ITEMS.length - 1 ? '1px solid var(--gray-100)' : 'none',
              flexShrink: 0,
              flex: 1,
              minWidth: 180,
            }}>
              <span style={{ fontSize: 24 }}>{item.icon}</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--gray-900)' }}>{item.title}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 1 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════ CATEGORIES ═══════════════ */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">✦ What We Offer</div>
            <h2>Shop By Category</h2>
            <p>One destination for all your household and business needs</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 16,
          }}>
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.label}
                to={`/products?category=${encodeURIComponent(cat.label)}`}
                onMouseEnter={() => setHoveredCat(i)}
                onMouseLeave={() => setHoveredCat(null)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 14,
                  padding: '28px 16px 22px',
                  background: hoveredCat === i ? 'white' : 'white',
                  border: hoveredCat === i ? '2px solid var(--orange)' : '2px solid var(--gray-100)',
                  borderRadius: 18,
                  textAlign: 'center',
                  transition: 'all 0.24s cubic-bezier(0.34,1.56,0.64,1)',
                  cursor: 'pointer',
                  transform: hoveredCat === i ? 'translateY(-6px)' : 'translateY(0)',
                  boxShadow: hoveredCat === i ? '0 12px 32px rgba(240,113,32,0.18)' : '0 2px 8px rgba(0,0,0,0.05)',
                }}
              >
                <div style={{
                  fontSize: 38,
                  lineHeight: 1,
                  transition: 'transform 0.3s var(--ease-bounce)',
                  transform: hoveredCat === i ? 'scale(1.2)' : 'scale(1)',
                }}>
                  {cat.icon}
                </div>
                <div style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: hoveredCat === i ? 'var(--orange)' : 'var(--gray-700)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  lineHeight: 1.3,
                  transition: 'color 0.2s',
                }}>
                  {cat.label}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ AD BANNER ═══════════════ */}
      {currentAd && (
        <section style={{ padding: '0 0 60px', background: 'var(--gray-50)' }}>
          <div className="container">
            <div style={{
              position: 'relative', borderRadius: 24, overflow: 'hidden',
              height: 280, cursor: 'pointer',
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
            }}>
              <img src={currentAd.image} alt={currentAd.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(90deg, rgba(13,27,64,0.9) 0%, rgba(13,27,64,0.4) 60%, transparent 100%)',
                display: 'flex', alignItems: 'center', padding: '0 52px'
              }}>
                <div>
                  <div style={{
                    display: 'inline-block',
                    background: 'var(--orange)', color: 'white',
                    fontSize: 10, fontWeight: 800, letterSpacing: 2,
                    textTransform: 'uppercase', padding: '4px 12px',
                    borderRadius: 99, marginBottom: 12,
                  }}>Special Offer</div>
                  <h2 style={{ color: 'white', fontSize: 'clamp(22px,4vw,38px)', marginBottom: 8, fontWeight: 900 }}>{currentAd.title}</h2>
                  <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 22, fontSize: 15 }}>{currentAd.subtitle}</p>
                  <Link to={currentAd.link} className="btn btn-primary">
                    Shop Now <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
              {activeAds.length > 1 && (
                <>
                  <div style={{ position: 'absolute', bottom: 18, right: 18, display: 'flex', gap: 6 }}>
                    {activeAds.map((_, i) => (
                      <button key={i} onClick={() => setAdIdx(i)} style={{
                        width: i === adIdx ? 28 : 8, height: 8, borderRadius: 99,
                        background: i === adIdx ? 'var(--orange)' : 'rgba(255,255,255,0.4)',
                        border: 'none', cursor: 'pointer', transition: 'all 0.3s'
                      }} />
                    ))}
                  </div>
                  <button onClick={() => setAdIdx(i => (i - 1 + activeAds.length) % activeAds.length)}
                    style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: 'none', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}>
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={() => setAdIdx(i => (i + 1) % activeAds.length)}
                    style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: 'none', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}>
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════ FEATURED PRODUCTS ═══════════════ */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">✦ Best Sellers</div>
            <h2>Featured Products</h2>
            <p>Handpicked essentials trusted by thousands of Indian households</p>
          </div>
          <div className="grid-products">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link to="/products" className="btn btn-outline btn-lg">
              View All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ WHY HARI SIRI ═══════════════ */}
      <section className="section" style={{
        background: 'linear-gradient(135deg, #f8faff 0%, #fff4ec 100%)',
      }}>
        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: 64, alignItems: 'center',
          }} className="why-grid">

            {/* Image side */}
            <div style={{ position: 'relative' }}>
              <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                <img
                  src="https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80"
                  alt="Quality Products"
                  style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }}
                />
              </div>
              {/* Overlay card */}
              <div style={{
                position: 'absolute', bottom: -20, right: -20,
                background: 'white',
                borderRadius: 16, padding: '18px 22px',
                boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
                border: '1px solid var(--gray-100)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 28 }}>🏆</span>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: 15, color: 'var(--navy)' }}>35 Years</div>
                    <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>of excellence</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text side */}
            <div>
              <div className="section-tag">✦ Why Choose Us</div>
              <h2 style={{ color: 'var(--navy)', fontSize: 'clamp(26px,4vw,40px)', margin: '16px 0 20px', letterSpacing: '-0.5px' }}>
                35 Years of Making<br />Life Easier
              </h2>
              <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: 28, fontSize: 15 }}>
                Hari Siri began in 1989 with a simple mission — bring durable, affordable products
                to every Indian home. Today we serve customers across India across 10+ categories
                with the same passion for quality.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
                {[
                  'Three decades of sales expertise',
                  'Customer relationships that matter',
                  'Research, Revive & Refresh — our development mantra',
                  'Direct partnerships with top manufacturers',
                ].map(point => (
                  <div key={point} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--orange), var(--orange-light))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, marginTop: 1,
                      boxShadow: '0 2px 8px rgba(240,113,32,0.3)',
                    }}>
                      <span style={{ color: 'white', fontSize: 11, fontWeight: 900 }}>✓</span>
                    </div>
                    <span style={{ color: 'var(--gray-700)', fontSize: 15, lineHeight: 1.5 }}>{point}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn btn-navy" style={{ fontSize: 15 }}>
                Read Our Story <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){ .why-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* ═══════════════ TESTIMONIALS ═══════════════ */}
      <section className="section" style={{
        background: 'var(--navy)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at 80% 20%, rgba(240,113,32,0.12) 0%, transparent 50%)',
        }} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="section-header">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(240,113,32,0.15)',
              border: '1px solid rgba(240,113,32,0.25)',
              color: 'var(--orange)',
              fontSize: 11, fontWeight: 800, letterSpacing: '2px',
              textTransform: 'uppercase', padding: '6px 16px',
              borderRadius: 99, marginBottom: 16,
            }}>
              <Heart size={11} /> Customer Love
            </div>
            <h2 style={{ color: 'white' }}>What Our Customers Say</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { name: 'Priya Sharma', loc: 'Tirupati', text: 'Hari Siri is truly a one-stop shop! I get everything from kitchen items to home appliances here. Quality is exceptional.', rating: 5, emoji: '🏠' },
              { name: 'Ravi Kumar', loc: 'Vijayawada', text: 'Been a loyal customer since 1995. Best quality products and amazing after-sales support!', rating: 5, emoji: '⭐' },
              { name: 'Lakshmi Devi', loc: 'Chennai', text: 'Ordered a water bottle and kitchen set — both arrived quickly with perfect packaging. Love this store!', rating: 5, emoji: '💝' },
            ].map(t => (
              <div key={t.name} style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 20, padding: 28,
                backdropFilter: 'blur(8px)',
                transition: 'background 0.2s, transform 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
                  {[1,2,3,4,5].map(s => <Star key={s} size={15} fill="#F59E0B" color="#F59E0B" />)}
                </div>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14.5, lineHeight: 1.75, marginBottom: 20 }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--orange), var(--orange-light))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 900, fontSize: 14,
                    flexShrink: 0, boxShadow: '0 4px 12px rgba(240,113,32,0.3)',
                  }}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ color: 'white', fontWeight: 800, fontSize: 14 }}>{t.name}</div>
                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 1 }}>📍 {t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/testimonials" className="btn btn-primary btn-lg">
              Read All Reviews <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA BANNER ═══════════════ */}
      <section style={{
        background: 'linear-gradient(135deg, var(--orange) 0%, #FF6B20 50%, var(--orange-light) 100%)',
        padding: '60px 0',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(circle at 80% 50%, rgba(255,255,255,0.12) 0%, transparent 50%)`,
        }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📞</div>
          <h2 style={{ color: 'white', fontSize: 'clamp(24px,4vw,40px)', marginBottom: 12 }}>
            Ready to Shop?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16, marginBottom: 28 }}>
            Call us or visit our store in Tirupati, Andhra Pradesh
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+919983759759" className="btn" style={{
              background: 'white', color: 'var(--orange)',
              fontWeight: 800, fontSize: 16,
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            }}>
              📞 +91 99837 59759
            </a>
            <Link to="/products" className="btn btn-ghost btn-lg" style={{ fontSize: 15 }}>
              Browse Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
