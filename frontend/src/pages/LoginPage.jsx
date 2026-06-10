import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, MapPin, Chrome } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { showToast } from '../components/Toast';

export default function LoginPage() {
  const { loginUser, registerUser, loginWithGoogle } = useApp();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get('redirect') || '/';
  const [tab, setTab] = useState('login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [loginForm, setLoginForm]   = useState({ email: '', password: '' });
  const [regForm,   setRegForm]     = useState({ name: '', email: '', password: '', phone: '', city: '' });

  const handleLogin = async () => {
    if (!loginForm.email || !loginForm.password) { showToast('Fill all fields', 'error'); return; }
    setLoading(true);
    try {
      const user = await loginUser(loginForm.email, loginForm.password);
      showToast(`Welcome back, ${user.name}!`);
      navigate(user.role === 'admin' ? '/admin' : redirect);
    } catch (err) {
      showToast(err.response?.data?.message || 'Login failed', 'error');
    }
    setLoading(false);
  };

  const handleRegister = async () => {
    if (!regForm.name || !regForm.email || !regForm.password) { showToast('Fill required fields', 'error'); return; }
    setLoading(true);
    try {
      const user = await registerUser(regForm);
      showToast(`Welcome, ${user.name}! 🎉`);
      navigate(redirect);
    } catch (err) {
      showToast(err.response?.data?.message || 'Registration failed', 'error');
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      const user = await loginWithGoogle();
      showToast(`Welcome, ${user.name}! 🎉`);
      navigate(user.role === 'admin' ? '/admin' : redirect);
    } catch (err) {
      showToast(err.response?.data?.message || 'Google sign-in failed. Check Firebase config.', 'error');
    }
    setGoogleLoading(false);
  };

  const tabStyle = (t) => ({
    flex: 1, padding: '13px', border: 'none', cursor: 'pointer',
    fontWeight: 700, fontSize: 14,
    background: tab === t ? 'var(--navy)' : 'var(--gray-100)',
    color: tab === t ? 'white' : 'var(--gray-600)',
    transition: 'all 0.2s'
  });

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', background: 'var(--gray-50)' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <img
            src="/logo.png"
            alt="Hari Siri Logo"
            style={{ width: 64, height: 64, borderRadius: 16, objectFit: 'cover', margin: '0 auto 12px', display: 'block' }}
          />
          <h2 style={{
            fontFamily: "'Urbanist', sans-serif",
            fontWeight: 900,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: 'var(--orange)',
            fontSize: 22
          }}>HARI SIRI</h2>
          <p style={{ color: 'var(--gray-600)', fontSize: 14 }}>Your trusted kitchenware store</p>
        </div>

        <div style={{ background: 'white', borderRadius: 20, boxShadow: 'var(--shadow-lg)', overflow: 'hidden' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--gray-200)' }}>
            <button style={tabStyle('login')}    onClick={() => setTab('login')}>Sign In</button>
            <button style={tabStyle('register')} onClick={() => setTab('register')}>Register</button>
          </div>

          <div style={{ padding: 28 }}>
            {/* Google Button */}
            <button onClick={handleGoogle} disabled={googleLoading}
              style={{
                width: '100%', padding: '12px', borderRadius: 10, marginBottom: 20,
                border: '2px solid var(--gray-200)', background: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                fontWeight: 700, fontSize: 14, color: 'var(--gray-800)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--orange)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--gray-200)'}
            >
              {googleLoading ? (
                <span style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid var(--gray-300)', borderTopColor: 'var(--orange)', animation: 'spin 0.8s linear infinite', display: 'inline-block' }} />
              ) : (
                <svg width="18" height="18" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
              )}
              {googleLoading ? 'Signing in...' : 'Continue with Google'}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
              <span style={{ color: 'var(--gray-400)', fontSize: 13, fontWeight: 600 }}>or</span>
              <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
            </div>

            {/* LOGIN */}
            {tab === 'login' && (
              <div>
                <div className="form-group">
                  <label>Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                    <input style={{ paddingLeft: 36 }} type="email" value={loginForm.email}
                      onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} placeholder="you@email.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                    <input style={{ paddingLeft: 36, paddingRight: 40 }} type={showPass ? 'text' : 'password'}
                      value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                      placeholder="Your password" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
                    <button onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)' }}>
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <button onClick={handleLogin} disabled={loading} className="btn btn-primary btn-full btn-lg" style={{ marginTop: 4 }}>
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
                <p style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--gray-500)' }}>
                  Admin? Use admin@harisiri.com
                </p>
              </div>
            )}

            {/* REGISTER */}
            {tab === 'register' && (
              <div>
                <div className="form-group">
                  <label>Full Name *</label>
                  <div style={{ position: 'relative' }}>
                    <User size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                    <input style={{ paddingLeft: 36 }} value={regForm.name}
                      onChange={e => setRegForm({ ...regForm, name: e.target.value })} placeholder="Your full name" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" value={regForm.email}
                      onChange={e => setRegForm({ ...regForm, email: e.target.value })} placeholder="Email" />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input value={regForm.phone}
                      onChange={e => setRegForm({ ...regForm, phone: e.target.value })} placeholder="+91 99999 99999" />
                  </div>
                </div>
                <div className="form-group">
                  <label>City</label>
                  <div style={{ position: 'relative' }}>
                    <MapPin size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                    <input style={{ paddingLeft: 36 }} value={regForm.city}
                      onChange={e => setRegForm({ ...regForm, city: e.target.value })} placeholder="Your city" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Password *</label>
                  <input type={showPass ? 'text' : 'password'} value={regForm.password}
                    onChange={e => setRegForm({ ...regForm, password: e.target.value })} placeholder="Min 6 characters" />
                </div>
                <button onClick={handleRegister} disabled={loading} className="btn btn-primary btn-full btn-lg">
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
