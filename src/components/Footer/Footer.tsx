import React from 'react';
import logoUrl from '../../assets/logo.webp';
import { Umbrella, Layers, Shirt, Briefcase, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="footer-root"
      style={{
        position: 'relative',
        zIndex: 50,
        isolation: 'isolate',
        background: '#14171c',
        color: '#d1d5db',
        padding: '64px 0 0',
        borderTop: '1px solid #1f2329',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        <div className="footer-grid">
          {/* Brand block */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{
                width: 48, height: 48,
                // background: '#fff',
                borderRadius: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                overflow: 'hidden', padding: 3,
                // border: '1.5px solid rgba(250,177,47,0.3)',
              }}>
                <img src={logoUrl} alt="AeroShield" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 20, fontWeight: 700, color: '#fff',
                }}>AeroShield</div>
                <div style={{ fontSize: 10, color: '#FAB12F', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Rain Protection Works
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: '#9ca3af', maxWidth: 280 }}>
              A technical showcase of premium rain protection products — umbrellas, tarpaulins, raincoats, and bag covers. Pure specification display, no purchase required.
            </p>

            {/* Info tags */}
            <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap' }}>
              {['Showcase Only', 'No Orders', '160 Products'].map((t) => (
                <span key={t} style={{
                  padding: '4px 12px',
                  background: 'rgba(250,177,47,0.1)',
                  border: '1px solid rgba(250,177,47,0.25)',
                  borderRadius: 9999, fontSize: 11, color: '#FAB12F', fontWeight: 700,
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ fontSize: 12, fontWeight: 800, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 18 }}>
              Collections
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Umbrellas', icon: Umbrella, page: 'products' },
                { label: 'Tarpaulins', icon: Layers, page: 'products' },
                { label: 'Raincoats', icon: Shirt, page: 'products' },
                { label: 'Bag Covers', icon: Briefcase, page: 'products' },
              ].map(({ label, icon: Icon, page }) => (
                <li key={label}>
                  <button
                    onClick={() => onNavigate(page)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: '#9ca3af', fontSize: 13, fontWeight: 500,
                      transition: 'color 0.2s', padding: 0,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FAB12F')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontSize: 12, fontWeight: 800, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 18 }}>
              Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Home', page: 'home' },
                { label: 'Products', page: 'products' },
                { label: 'Compare', page: 'compare' },
                { label: 'Material Lab', page: 'tech' },
                { label: 'Inquiry', page: 'inquiry' },
              ].map(({ label, page }) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: '#9ca3af', fontSize: 13, fontWeight: 500,
                      transition: 'color 0.2s', padding: 0,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FAB12F')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: 12, fontWeight: 800, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 18 }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { icon: Mail, text: 'info@aeroshield.in', href: 'mailto:info@aeroshield.in' },
                { icon: Phone, text: '+91 98765 43210', href: 'tel:+919876543210' },
                { icon: MapPin, text: 'Chennai, Tamil Nadu, India', href: '#' },
              ].map(({ icon: Icon, text, href }) => (
                <a
                  key={text}
                  href={href}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                    color: '#9ca3af', fontSize: 13, textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#FAB12F')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
                >
                  <Icon size={14} style={{ marginTop: 2, flexShrink: 0, color: '#FAB12F' }} />
                  {text}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{
          padding: '20px 0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 8,
        }}>
          <p style={{ fontSize: 12, color: '#6b7280' }}>
            © {year} AeroShield Rain Protection Works. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: '#4b5563' }}>
            Showcase Platform · No Commerce · Specification Display Only
          </p>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 48px;
          padding-bottom: 48px;
          border-bottom: 1px solid #1f2329;
        }
        @media (max-width: 960px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 32px;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>
    </footer>
  );
};
