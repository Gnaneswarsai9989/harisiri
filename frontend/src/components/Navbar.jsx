import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, ChevronDown, LogOut, Shield, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { currentUser, isAdmin, logout, cartCount } = useApp();
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled,     setScrolled]     = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About' },
    { to: '/testimonials', label: 'Reviews' },
  ];

  const handleLogout = () => { logout(); setUserMenuOpen(false); navigate('/'); };
  const isActive = (p) => p === '/' ? location.pathname === '/' : location.pathname.startsWith(p);

  return (
    <>
      <header className={`hs-nav${scrolled ? ' hs-nav--scrolled' : ''}`}>
        <div className="hs-nav__inner container">

          {/* ── Logo ── */}
          <Link to="/" className="hs-nav__logo">
            <div className="hs-nav__logo-img-wrap">
              <img src="/logo.png" alt="Hari Siri" className="hs-nav__logo-img" />
            </div>
            <div>
              <div className="hs-nav__brand">HARI SIRI</div>
              <div className="hs-nav__sub">ONE STOP SHOP</div>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <nav className="hs-nav__links desktop-nav">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}
                className={`hs-nav__link${isActive(link.to) ? ' hs-nav__link--active' : ''}`}>
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link to="/admin"
                className={`hs-nav__link hs-nav__link--admin${isActive('/admin') ? ' hs-nav__link--active' : ''}`}>
                <Shield size={12} /> Admin
              </Link>
            )}
          </nav>

          {/* ── Actions ── */}
          <div className="hs-nav__actions">

            {/* Cart */}
            <Link to="/cart" className="hs-nav__cart">
              <ShoppingCart size={19} />
              {cartCount > 0 && <span className="hs-nav__cart-badge">{cartCount}</span>}
            </Link>

            {/* Auth */}
            {currentUser ? (
              <div style={{ position: 'relative' }}>
                <button className="hs-nav__user-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                  <div className="hs-nav__avatar">
                    {currentUser.name?.[0]?.toUpperCase()}
                  </div>
                  <span className="hs-nav__user-name">{currentUser.name?.split(' ')[0]}</span>
                  <ChevronDown size={13} className={`hs-nav__chevron${userMenuOpen ? ' open' : ''}`} />
                </button>
                {userMenuOpen && (
                  <div className="hs-nav__dropdown">
                    <div className="hs-nav__dropdown-header">
                      <div className="hs-nav__dropdown-avatar">
                        {currentUser.name?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <div className="hs-nav__dropdown-name">{currentUser.name}</div>
                        <div className="hs-nav__dropdown-email">{currentUser.email}</div>
                      </div>
                    </div>
                    <Link to="/orders" className="hs-nav__dropdown-item"
                      onClick={() => setUserMenuOpen(false)}>
                      <Package size={14} /> My Orders
                    </Link>
                    <button className="hs-nav__dropdown-item hs-nav__dropdown-item--danger"
                      onClick={handleLogout}>
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hs-nav__signin">Sign In</Link>
            )}

            {/* Hamburger */}
            <button className="hs-nav__hamburger mobile-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="hs-mobile-menu">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to}
              className={`hs-mobile-menu__link${isActive(link.to) ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}>
              {link.label}
              {isActive(link.to) && <span className="hs-mobile-menu__dot" />}
            </Link>
          ))}
          <div className="hs-mobile-menu__divider" />
          {currentUser ? (
            <button className="hs-mobile-menu__logout" onClick={() => { handleLogout(); setMenuOpen(false); }}>
              <LogOut size={15} /> Sign Out
            </button>
          ) : (
            <Link to="/login" className="hs-mobile-menu__cta" onClick={() => setMenuOpen(false)}>
              Sign In
            </Link>
          )}
        </div>
      )}

      <style>{`
        /* ═══════════════════════════════
           HARI SIRI — Modern Navbar
        ═══════════════════════════════ */

        .hs-nav {
          position: sticky;
          top: 0;
          z-index: 200;
          background: #070E22;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          transition: background 0.35s ease, box-shadow 0.35s ease;
        }
        .hs-nav--scrolled {
          background: #040A18;
          box-shadow: 0 4px 32px rgba(0,0,0,0.4);
          border-bottom-color: rgba(255,255,255,0.08);
        }

        .hs-nav__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 66px;
        }

        /* Logo */
        .hs-nav__logo {
          display: flex;
          align-items: center;
          gap: 11px;
          flex-shrink: 0;
          text-decoration: none;
        }
        .hs-nav__logo-img-wrap {
          width: 38px; height: 38px;
          border-radius: 10px;
          overflow: hidden;
          flex-shrink: 0;
          box-shadow: 0 0 0 1px rgba(240,113,32,0.3), 0 4px 12px rgba(0,0,0,0.3);
        }
        .hs-nav__logo-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
        }
        .hs-nav__brand {
          font-family: 'Urbanist', sans-serif;
          font-weight: 900;
          font-size: 16px;
          color: #ffffff;
          letter-spacing: 3px;
          text-transform: uppercase;
          line-height: 1.15;
        }
        .hs-nav__sub {
          font-family: 'Urbanist', sans-serif;
          font-weight: 400;
          font-size: 8px;
          color: rgba(255,255,255,0.35);
          letter-spacing: 2.5px;
          text-transform: uppercase;
        }

        /* Nav links */
        .hs-nav__links {
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .hs-nav__link {
          position: relative;
          padding: 7px 14px;
          border-radius: 8px;
          font-size: 13.5px;
          font-weight: 600;
          color: rgba(255,255,255,0.55);
          letter-spacing: 0.3px;
          transition: color 0.2s, background 0.2s;
          text-decoration: none;
          white-space: nowrap;
        }
        .hs-nav__link:hover {
          color: rgba(255,255,255,0.9);
          background: rgba(255,255,255,0.06);
        }
        .hs-nav__link--active {
          color: #ffffff !important;
          font-weight: 700;
        }
        .hs-nav__link--active::after {
          content: '';
          position: absolute;
          bottom: 3px;
          left: 50%;
          transform: translateX(-50%);
          width: 18px; height: 2px;
          background: var(--orange);
          border-radius: 99px;
        }
        .hs-nav__link--admin {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-left: 4px;
          padding: 6px 12px;
          background: rgba(240,113,32,0.12);
          border: 1px solid rgba(240,113,32,0.25);
          color: var(--orange) !important;
          border-radius: 8px;
          font-size: 12.5px;
        }
        .hs-nav__link--admin:hover {
          background: rgba(240,113,32,0.2) !important;
        }

        /* Actions */
        .hs-nav__actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* Cart */
        .hs-nav__cart {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px; height: 38px;
          border-radius: 10px;
          color: rgba(255,255,255,0.6);
          transition: background 0.2s, color 0.2s;
          text-decoration: none;
        }
        .hs-nav__cart:hover {
          background: rgba(255,255,255,0.08);
          color: white;
        }
        .hs-nav__cart-badge {
          position: absolute;
          top: 3px; right: 3px;
          background: var(--orange);
          color: white;
          width: 16px; height: 16px;
          border-radius: 50%;
          font-size: 9px; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 0 2px rgba(9,14,32,0.9);
        }

        /* User button */
        .hs-nav__user-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 5px 12px 5px 5px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 99px;
          cursor: pointer;
          color: rgba(255,255,255,0.8);
          font-family: 'Nunito', sans-serif;
          font-size: 13px;
          font-weight: 700;
          transition: background 0.2s, border-color 0.2s;
        }
        .hs-nav__user-btn:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.2);
        }
        .hs-nav__avatar {
          width: 28px; height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--orange), var(--orange-light));
          display: flex; align-items: center; justify-content: center;
          color: white; font-weight: 900; font-size: 12px;
          flex-shrink: 0;
        }
        .hs-nav__user-name { font-weight: 700; font-size: 13px; }
        .hs-nav__chevron { transition: transform 0.2s; color: rgba(255,255,255,0.4); }
        .hs-nav__chevron.open { transform: rotate(180deg); }

        /* Dropdown */
        .hs-nav__dropdown {
          position: absolute;
          right: 0; top: calc(100% + 10px);
          background: #111827;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          min-width: 210px;
          overflow: hidden;
          z-index: 300;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          animation: slideUp 0.18s ease;
        }
        .hs-nav__dropdown-header {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.03);
        }
        .hs-nav__dropdown-avatar {
          width: 36px; height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--orange), var(--orange-light));
          display: flex; align-items: center; justify-content: center;
          color: white; font-weight: 900; font-size: 14px;
          flex-shrink: 0;
        }
        .hs-nav__dropdown-name { color: white; font-weight: 800; font-size: 13.5px; }
        .hs-nav__dropdown-email { color: rgba(255,255,255,0.4); font-size: 11px; margin-top: 1px; }
        .hs-nav__dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 11px 16px;
          color: rgba(255,255,255,0.7);
          font-weight: 700; font-size: 13px;
          background: none; border: none; cursor: pointer;
          text-decoration: none;
          transition: background 0.15s, color 0.15s;
          font-family: 'Nunito', sans-serif;
        }
        .hs-nav__dropdown-item:hover {
          background: rgba(255,255,255,0.06);
          color: white;
        }
        .hs-nav__dropdown-item--danger { color: #f87171; border-top: 1px solid rgba(255,255,255,0.05); }
        .hs-nav__dropdown-item--danger:hover { background: rgba(239,68,68,0.08); color: #ef4444; }

        /* Sign In button */
        .hs-nav__signin {
          display: inline-flex;
          align-items: center;
          padding: 8px 20px;
          background: var(--orange);
          color: white;
          font-weight: 800;
          font-size: 13px;
          border-radius: 10px;
          letter-spacing: 0.2px;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 14px rgba(240,113,32,0.3);
        }
        .hs-nav__signin:hover {
          background: #ff8c42;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(240,113,32,0.45);
        }

        /* Hamburger */
        .hs-nav__hamburger {
          display: none;
          align-items: center; justify-content: center;
          width: 38px; height: 38px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: rgba(255,255,255,0.7);
          cursor: pointer;
          transition: background 0.2s;
        }
        .hs-nav__hamburger:hover { background: rgba(255,255,255,0.1); color: white; }

        /* ── Mobile Menu ── */
        .hs-mobile-menu {
          position: fixed;
          top: 66px; left: 0; right: 0; bottom: 0;
          background: rgba(9,14,32,0.97);
          backdrop-filter: blur(20px);
          z-index: 199;
          padding: 16px 24px 32px;
          display: flex;
          flex-direction: column;
          animation: fadeIn 0.2s ease;
          overflow-y: auto;
        }
        .hs-mobile-menu__link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          font-size: 17px;
          font-weight: 700;
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          transition: color 0.2s;
        }
        .hs-mobile-menu__link.active { color: white; }
        .hs-mobile-menu__link:hover { color: var(--orange); }
        .hs-mobile-menu__dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--orange);
        }
        .hs-mobile-menu__divider { height: 1px; background: rgba(255,255,255,0.06); margin: 16px 0; }
        .hs-mobile-menu__logout {
          display: flex; align-items: center; gap: 8px;
          background: none; border: 1px solid rgba(239,68,68,0.3);
          color: #f87171;
          padding: 12px 20px;
          border-radius: 10px;
          font-size: 14px; font-weight: 700;
          cursor: pointer;
          font-family: 'Nunito', sans-serif;
          transition: background 0.2s;
        }
        .hs-mobile-menu__logout:hover { background: rgba(239,68,68,0.08); }
        .hs-mobile-menu__cta {
          display: flex; justify-content: center;
          padding: 14px;
          background: var(--orange);
          color: white;
          font-weight: 800; font-size: 15px;
          border-radius: 12px;
          text-decoration: none;
          text-align: center;
          box-shadow: 0 8px 24px rgba(240,113,32,0.35);
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hs-nav__hamburger { display: flex !important; }
          .hs-nav__user-name { display: none; }
        }
      `}</style>
    </>
  );
}
