import React from 'react';
import { Award, Users, TrendingUp, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>About Hari Siri</h1>
          <p>Three decades of making life easier for Indian families</p>
        </div>
      </div>

      {/* Story */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <div>
              <div className="section-tag">Our Story</div>
              <h2 style={{ color: 'var(--navy)', fontSize: 36, margin: '12px 0 20px' }}>Started with a Dream in 1989</h2>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, marginBottom: 16 }}>
                Hari Siri was born in 1989 in Tirupati, Andhra Pradesh, with a single vision — to make quality kitchen products accessible to every Indian household. What started as a small kitchenware store has grown into a trusted brand serving customers across India.
              </p>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, marginBottom: 16 }}>
                Over three decades, we've built relationships that go beyond transactions. Our customers are our family, and their satisfaction is our greatest achievement.
              </p>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.8 }}>
                Today, Hari Siri continues to Research, Revive and Refresh its product range — always staying true to the original mission of making life easier.
              </p>
            </div>
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
                alt="Our Story" style={{ width: '100%', height: 400, objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Core Values</div>
            <h2>What Drives Us</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[
              { Icon: Award, title: 'Quality First', desc: 'Every product we carry is rigorously tested for durability, safety, and performance. No compromises.' },
              { Icon: Users, title: 'Customer Relationships', desc: 'We believe in building lifelong relationships. Your trust is the foundation of everything we do.' },
              { Icon: TrendingUp, title: 'Research & Innovation', desc: 'Our development mantra: Research, Revive, Refresh. We stay ahead by constantly improving.' },
              { Icon: Heart, title: 'Made for India', desc: 'Every product is chosen with the Indian kitchen in mind — our climate, cooking styles, and budgets.' },
            ].map(({ Icon, title, desc }) => (
              <div key={title} style={{ background: 'white', borderRadius: 16, padding: 28, boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: 52, height: 52, borderRadius: 12, background: 'var(--orange-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={24} color="var(--orange)" />
                </div>
                <h3 style={{ color: 'var(--navy)', marginBottom: 10, fontSize: 18 }}>{title}</h3>
                <p style={{ color: 'var(--gray-600)', fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Our Journey</div>
            <h2>35 Years of Growth</h2>
          </div>
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            {[
              { year: '1989', title: 'Founded in Tirupati', desc: 'Hari Siri opens its first store in Tirupati, Andhra Pradesh.' },
              { year: '1995', title: 'Expanded Product Range', desc: 'Introduced premium non-stick cookware and stainless steel lines.' },
              { year: '2005', title: 'Pan-India Reach', desc: 'Began serving customers across Andhra Pradesh and Tamil Nadu.' },
              { year: '2015', title: 'Digital Presence', desc: 'Launched online operations to reach customers nationwide.' },
              { year: '2024', title: 'e-Commerce & Beyond', desc: 'Now available online with nationwide delivery and Amazon partnerships.' },
            ].map((m, i) => (
              <div key={m.year} style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 12, flexShrink: 0 }}>
                    {m.year.slice(2)}
                  </div>
                  {i < 4 && <div style={{ width: 2, flex: 1, background: 'var(--gray-200)', margin: '6px 0' }} />}
                </div>
                <div style={{ paddingBottom: 16 }}>
                  <div style={{ color: 'var(--orange)', fontSize: 13, fontWeight: 700 }}>{m.year}</div>
                  <h4 style={{ color: 'var(--navy)', fontSize: 17, margin: '4px 0 6px' }}>{m.title}</h4>
                  <p style={{ color: 'var(--gray-600)', fontSize: 14 }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section style={{ background: 'var(--navy)', padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 32, textAlign: 'center' }}>
            {[
              { val: '1989', label: 'Established' },
              { val: '50,000+', label: 'Happy Customers' },
              { val: '200+', label: 'Products' },
              { val: '35+', label: 'Years of Trust' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ color: 'var(--orange)', fontSize: 36, fontWeight: 900 }}>{s.val}</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
