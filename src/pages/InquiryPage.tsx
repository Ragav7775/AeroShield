import React, { useState } from 'react';
import {
  Building2, Send, CheckCircle2, Shield,
  Mail, Phone, MapPin, Clock, Umbrella, Layers, Shirt, Briefcase,
} from 'lucide-react';
import { Footer } from '../components/Footer/Footer';

export const InquiryPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    categoryInterest: 'umbrellas',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const field = (label: string, node: React.ReactNode) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{
        fontSize: 11, fontWeight: 800, textTransform: 'uppercase' as const,
        letterSpacing: '0.08em', color: '#4b5563',
      }}>{label}</label>
      {node}
    </div>
  );

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '13px 16px',
    background: '#f9fafb', border: '1.5px solid #e5e7eb',
    borderRadius: 12, fontSize: 14, color: '#14171c',
    outline: 'none', fontFamily: 'inherit',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box' as const,
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7f7f7', paddingTop: 88 }}>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(180deg, #fff 0%, #f7f7f7 100%)',
        borderBottom: '1px solid #ebebeb',
        padding: 'clamp(40px, 7vw, 72px) clamp(16px, 4vw, 40px)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 16px', marginBottom: 18,
            background: 'rgba(250,177,47,0.1)', border: '1px solid rgba(250,177,47,0.3)',
            borderRadius: 9999, fontSize: 11, fontWeight: 800,
            textTransform: 'uppercase' as const, letterSpacing: '0.1em', color: '#c47e00',
          }}>
            <Building2 size={13} /> B2B Technical Inquiry
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(26px, 5vw, 48px)',
            fontWeight: 800, color: '#14171c', lineHeight: 1.2,
            letterSpacing: '-0.02em', marginBottom: 14,
          }}>
            Get in Touch with<br />AeroShield
          </h1>
          <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.75 }}>
            Interested in bulk supply, wholesale distribution, or custom rain protection solutions? Send us a technical inquiry — our team will respond within 24 hours.
          </p>
        </div>
      </div>

      {/* ── Main content ──────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(32px, 5vw, 60px) clamp(16px, 4vw, 40px)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) minmax(0,360px)',
          gap: 28,
          alignItems: 'start',
        }}
          className="inquiry-layout"
        >

          {/* ── Left: Form ─────────────────────────────────────────── */}
          <div style={{
            background: '#fff', borderRadius: 24,
            border: '1px solid #ebebeb',
            padding: 'clamp(24px, 4vw, 40px)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
          }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <div style={{
                  width: 72, height: 72,
                  background: 'rgba(250,177,47,0.1)',
                  border: '2px solid rgba(250,177,47,0.3)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                }}>
                  <CheckCircle2 size={32} color="#FAB12F" />
                </div>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 26, fontWeight: 800, color: '#14171c', marginBottom: 12,
                }}>
                  Inquiry Received!
                </h3>
                <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.7, maxWidth: 380, margin: '0 auto 28px' }}>
                  Thank you for contacting AeroShield. Our commercial team will review your request and respond within 24 business hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', company: '', email: '', phone: '', categoryInterest: 'umbrellas', message: '' }); }}
                  className="btn-gold"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <div>
                  <h2 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 22, fontWeight: 700, color: '#14171c', marginBottom: 6,
                  }}>
                    Technical Inquiry Form
                  </h2>
                  <p style={{ fontSize: 13, color: '#9ca3af' }}>
                    All fields marked * are required.
                  </p>
                </div>

                {/* Row 1 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
                  {field('Full Name *',
                    <input type="text" required placeholder="e.g. Arjun Mehta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = '#FAB12F')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  )}
                  {field('Company / Organization *',
                    <input type="text" required placeholder="e.g. Apex Outdoor Gear Ltd."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = '#FAB12F')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  )}
                </div>

                {/* Row 2 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
                  {field('Work Email *',
                    <input type="email" required placeholder="arjun@apexgear.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = '#FAB12F')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  )}
                  {field('Phone Number',
                    <input type="tel" placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = '#FAB12F')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  )}
                </div>

                {/* Category */}
                {field('Category of Interest *',
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 8 }}>
                    {[
                      { val: 'umbrellas',  label: 'Umbrellas',   icon: Umbrella },
                      { val: 'tarpaulins', label: 'Tarpaulins',  icon: Layers },
                      { val: 'raincoats',  label: 'Raincoats',   icon: Shirt },
                      { val: 'bagCovers',  label: 'Bag Covers',  icon: Briefcase },
                    ].map(({ val, label, icon: Icon }) => (
                      <button
                        key={val} type="button"
                        onClick={() => setFormData({ ...formData, categoryInterest: val })}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 8,
                          padding: '10px 14px',
                          background: formData.categoryInterest === val ? 'rgba(250,177,47,0.12)' : '#f9fafb',
                          border: `1.5px solid ${formData.categoryInterest === val ? 'rgba(250,177,47,0.5)' : '#e5e7eb'}`,
                          borderRadius: 12, fontSize: 13, fontWeight: 600,
                          color: formData.categoryInterest === val ? '#c47e00' : '#4b5563',
                          cursor: 'pointer', transition: 'all 0.2s',
                          fontFamily: 'inherit',
                        }}
                      >
                        <Icon size={14} />
                        {label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Message */}
                {field('Inquiry Details / Specification Requirements *',
                  <textarea
                    rows={5} required
                    placeholder="Describe your requirements — estimated quantities, custom specifications, distribution territories, or questions about specific products..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={(e) => (e.target.style.borderColor = '#FAB12F')}
                    onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                  />
                )}

                {/* Footer row */}
                <div style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', gap: 14,
                  flexWrap: 'wrap', paddingTop: 4,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#9ca3af', fontSize: 12 }}>
                    <Shield size={14} color="#FAB12F" />
                    Strictly B2B inquiry · No consumer orders processed
                  </div>
                  <button type="submit" className="btn-gold" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    Submit Inquiry <Send size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* ── Right: Contact info ────────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Contact card */}
            <div style={{
              background: '#14171c', borderRadius: 24, padding: '28px 24px',
              border: '1px solid #1f2329',
            }}>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 20,
              }}>
                Contact Details
              </h3>
              {[
                { icon: Mail,    text: 'info@aeroshield.in',      href: 'mailto:info@aeroshield.in' },
                { icon: Phone,   text: '+91 98765 43210',         href: 'tel:+919876543210' },
                { icon: MapPin,  text: 'Chennai, Tamil Nadu',     href: '#' },
                { icon: Clock,   text: 'Mon–Sat  9am – 6pm IST',  href: '#' },
              ].map(({ icon: Icon, text, href }) => (
                <a key={text} href={href}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '12px 0', color: '#d1d5db', fontSize: 13,
                    textDecoration: 'none', borderBottom: '1px solid #1f2329',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#FAB12F')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#d1d5db')}
                >
                  <span style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(250,177,47,0.12)',
                    border: '1px solid rgba(250,177,47,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={15} color="#FAB12F" />
                  </span>
                  {text}
                </a>
              ))}
            </div>

            {/* Notice card */}
            <div style={{
              background: 'rgba(250,177,47,0.06)',
              border: '1.5px solid rgba(250,177,47,0.25)',
              borderRadius: 20, padding: '22px 20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <Shield size={18} color="#c47e00" />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#c47e00' }}>
                  Showcase Platform Notice
                </span>
              </div>
              <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.65 }}>
                AeroShield is a <strong style={{ color: '#14171c' }}>product specification showcase</strong>. No direct consumer orders are processed on this platform. Inquiries are for B2B wholesale and technical reference only.
              </p>
            </div>

            {/* Category interest pills */}
            <div style={{
              background: '#fff', borderRadius: 20,
              border: '1px solid #ebebeb', padding: '22px 20px',
            }}>
              <p style={{ fontSize: 11, fontWeight: 800, color: '#9ca3af', textTransform: 'uppercase' as const, letterSpacing: '0.1em', marginBottom: 14 }}>
                Our Categories
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { icon: Umbrella,  label: 'Umbrellas',  sub: '40 products — Windproof to Golf' },
                  { icon: Layers,    label: 'Tarpaulins', sub: '40 products — Camping to Industrial' },
                  { icon: Shirt,     label: 'Raincoats',  sub: '40 products — 3-Layer Technical' },
                  { icon: Briefcase, label: 'Bag Covers', sub: '40 products — All Backpack Sizes' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 14px',
                    background: '#fafafa', borderRadius: 12,
                    border: '1px solid #f0f0f0',
                  }}>
                    <span style={{
                      width: 34, height: 34, borderRadius: 10,
                      background: 'rgba(250,177,47,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={15} color="#c47e00" />
                    </span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#14171c' }}>{label}</div>
                      <div style={{ fontSize: 11, color: '#9ca3af' }}>{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Google Location & Manual Store Locator Section (Requirement 9) ── */}
        <div style={{
          marginTop: 44,
          background: '#fff',
          borderRadius: 24,
          border: '1px solid #ebebeb',
          padding: 'clamp(24px, 4vw, 36px)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 16, flexWrap: 'wrap', marginBottom: 20,
          }}>
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 12px', background: 'rgba(250,177,47,0.1)',
                border: '1px solid rgba(250,177,47,0.3)', borderRadius: 9999,
                fontSize: 11, fontWeight: 800, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: '#c47e00', marginBottom: 8,
              }}>
                <MapPin size={12} /> Store Location
              </div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(20px, 3.5vw, 32px)', fontWeight: 800,
                color: '#14171c', lineHeight: 1.2,
              }}>
                Locate AeroShield Store & Works
              </h2>
            </div>

            <a
              href="https://maps.google.com/?q=Chennai,Tamil+Nadu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13 }}
            >
              Open in Google Maps ↗
            </a>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 340px)',
            gap: 24,
            alignItems: 'stretch',
          }} className="location-grid">
            {/* Embedded Google Map */}
            <div style={{
              borderRadius: 16,
              overflow: 'hidden',
              border: '1px solid #e5e7eb',
              minHeight: 340,
              background: '#f3f4f6',
            }}>
              <iframe
                title="AeroShield Store Google Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.88654004944!2d80.06892556530663!3d13.047525492652157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f5d3686%3A0x6f6692c5750f00f0!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 340 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Manual Locator Card */}
            <div style={{
              background: '#fafafa',
              borderRadius: 16,
              border: '1px solid #f0f0f0',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 16,
            }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#14171c', marginBottom: 12 }}>
                  Store Address & Coordinates
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <MapPin size={16} color="#FAB12F" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.5 }}>
                      <strong>AeroShield Protection Works</strong><br />
                      Mount Road, Anna Salai, Chennai, Tamil Nadu – 600002
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Clock size={16} color="#FAB12F" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: '#4b5563' }}>
                      Operating Hours: Mon–Sat 9:00 AM – 6:00 PM IST
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Building2 size={16} color="#FAB12F" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: '#4b5563' }}>
                      Coordinates: 13.0827° N, 80.2707° E
                    </span>
                  </div>
                </div>
              </div>

              {/* Manual search input */}
              <div style={{
                background: '#fff',
                border: '1.5px solid #e5e7eb',
                borderRadius: 12,
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}>
                <label style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', color: '#9ca3af', letterSpacing: '0.05em' }}>
                  Manual Store Search
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    placeholder="Enter city or area..."
                    defaultValue="Chennai, Tamil Nadu"
                    style={{
                      flex: 1, padding: '8px 12px', border: '1px solid #e5e7eb',
                      borderRadius: 8, fontSize: 12, outline: 'none',
                    }}
                    id="manual-loc-input"
                  />
                  <button
                    type="button"
                    className="btn-gold"
                    style={{ padding: '8px 14px', fontSize: 12 }}
                    onClick={() => {
                      const input = (document.getElementById('manual-loc-input') as HTMLInputElement)?.value;
                      if (input) {
                        window.open(`https://maps.google.com/?q=${encodeURIComponent(input)}`, '_blank');
                      }
                    }}
                  >
                    Locate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile responsive styles via inline <style> */}
      <style>{`
        @media (max-width: 820px) {
          .inquiry-layout, .location-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 520px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
      <Footer onNavigate={() => {}} />
    </div>
  );
};
