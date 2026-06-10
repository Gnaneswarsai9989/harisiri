import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'white', paddingTop: 60 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, paddingBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <img
                src="/logo.png"
                alt="Hari Siri Logo"
                style={{ width: 42, height: 42, borderRadius: 10, objectFit: 'cover' }}
              />
              <div>
                <div style={{
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 900,
                  fontSize: 18,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: 'var(--orange)'
                }}>HARI SIRI</div>
                <div style={{
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 300,
                  fontSize: 9,
                  letterSpacing: '2.5px',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.5)'
                }}>ONE STOP SHOP · SINCE 1989</div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
              One stop shop for all your needs — from kitchen essentials to electronics, cycles to agricultural equipment. Trusted since 1989.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { Icon: Instagram, href: 'https://www.instagram.com/harisiri1989', label: 'Instagram' },
                { Icon: Facebook,  href: '#',                                      label: 'Facebook'  },
                { Icon: Youtube,   href: '#',                                      label: 'YouTube'   }
              ].map(({ Icon, href, label }, i) => (
                <a key={i} href={href} style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: 'rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.7)', transition: 'background 0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--orange)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'var(--orange)', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>Quick Links</h4>
            {[
              { to: '/', label: 'Home' },
              { to: '/products', label: 'All Products' },
              { to: '/about', label: 'About Us' },
              { to: '/testimonials', label: 'Customer Reviews' },
              { to: '/login', label: 'My Account' },
            ].map(link => (
              <Link key={link.to} to={link.to} style={{
                display: 'block', color: 'rgba(255,255,255,0.65)', fontSize: 14,
                marginBottom: 10, transition: 'color 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
              >{link.label}</Link>
            ))}
          </div>

          {/* Categories */}
          <div>
            <h4 style={{ color: 'var(--orange)', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>Categories</h4>
            {['Pressure Cookers', 'Non-Stick Cookware', 'Water Bottles', 'Casseroles', 'Tawas & Pans', 'Storage Containers'].map(cat => (
              <Link key={cat} to={`/products?category=${cat}`} style={{
                display: 'block', color: 'rgba(255,255,255,0.65)', fontSize: 14,
                marginBottom: 10, transition: 'color 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
              >{cat}</Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: 'var(--orange)', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>Contact Us</h4>
            {[
                          { Icon: MapPin, text: 'Tirupati, Andhra Pradesh, India' },
              { Icon: Phone, text: '+91 99837 59759', href: 'tel:+919983759759' },
              { Icon: Mail, text: 'harisiri1989@gmail.com', href: 'mailto:harisiri1989@gmail.com' },
            ].map(({ Icon, text }, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 14, color: 'rgba(255,255,255,0.65)', fontSize: 14 }}>
                <Icon size={16} style={{ color: 'var(--orange)', marginTop: 2, flexShrink: 0 }} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          padding: '20px 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12
        }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
            © 2024 Hari Siri. All rights reserved. Since 1989.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
            Made with ❤️ for Indian kitchens
          </p>
        </div>
      </div>
    </footer>
  );
}
