import React, { useState } from 'react';
import { Star, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { showToast } from '../components/Toast';

export default function TestimonialsPage() {
  const { testimonials, setTestimonials, currentUser } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: currentUser?.name || '', location: '', rating: 5, text: '' });

  const handleSubmit = () => {
    if (!form.name || !form.text) { showToast('Please fill all fields', 'error'); return; }
    const newT = { id: 't' + Date.now(), ...form, avatar: form.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) };
    setTestimonials(prev => [newT, ...prev]);
    setShowForm(false);
    setForm({ name: currentUser?.name || '', location: '', rating: 5, text: '' });
    showToast('Review submitted! Thank you 🙏');
  };

  return (
    <div>
      <div className="page-header">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1>Customer Reviews</h1>
            <p>Real experiences from our valued customers</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            <Plus size={16} /> Write a Review
          </button>
        </div>
      </div>

      <div className="container section-sm">
        {/* Review Form */}
        {showForm && (
          <div style={{ background: 'white', borderRadius: 16, padding: 28, marginBottom: 36, boxShadow: 'var(--shadow)' }}>
            <h3 style={{ color: 'var(--navy)', marginBottom: 20 }}>Share Your Experience</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City, State" />
              </div>
            </div>
            <div className="form-group">
              <label>Rating</label>
              <div style={{ display: 'flex', gap: 6 }}>
                {[1,2,3,4,5].map(s => (
                  <button key={s} onClick={() => setForm({ ...form, rating: s })} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                    <Star size={28} fill={s <= form.rating ? '#F59E0B' : 'none'} color={s <= form.rating ? '#F59E0B' : '#D1D5DB'} />
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Your Review</label>
              <textarea value={form.text} onChange={e => setForm({ ...form, text: e.target.value })}
                placeholder="Tell us about your experience..." rows={4} />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={handleSubmit} className="btn btn-primary">Submit Review</button>
              <button onClick={() => setShowForm(false)} className="btn" style={{ background: 'var(--gray-100)', color: 'var(--gray-800)' }}>Cancel</button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 20, marginBottom: 40 }}>
          {[
            { val: '4.8★', label: 'Average Rating' },
            { val: testimonials.length + '+', label: 'Total Reviews' },
            { val: '98%', label: 'Recommend Us' },
          ].map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: 12, padding: '20px', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--orange)' }}>{s.val}</div>
              <div style={{ fontSize: 13, color: 'var(--gray-600)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Reviews Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {testimonials.map(t => (
            <div key={t.id} style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={15} fill={s <= t.rating ? '#F59E0B' : 'none'} color={s <= t.rating ? '#F59E0B' : '#D1D5DB'} />
                ))}
              </div>
              <p style={{ color: 'var(--gray-700)', lineHeight: 1.7, marginBottom: 16, fontSize: 14 }}>
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--navy), var(--orange))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 800, fontSize: 14
                }}>
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: 'var(--navy)', fontSize: 14 }}>{t.name}</div>
                  {t.location && <div style={{ color: 'var(--gray-500)', fontSize: 12 }}>{t.location}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
