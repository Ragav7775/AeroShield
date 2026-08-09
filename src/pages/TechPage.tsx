import React, { useState } from 'react';
import {
  Droplets, Wind, ShieldCheck, Cpu, Layers, Sparkles,
  Thermometer, Zap, BarChart3, ChevronRight,
} from 'lucide-react';
import { Footer } from '../components/Footer/Footer';

export const TechPage: React.FC<{ onNavigate?: (page: string) => void }> = ({ onNavigate }) => {
  const [testPressure, setTestPressure] = useState<number>(20000);

  const getPressureLabel = (val: number) => {
    if (val < 10000) return { label: 'Light Rain Shield', grade: 'Grade A', color: '#3b82f6' };
    if (val < 20000) return { label: 'Heavy Rainstorm Barrier', grade: 'Grade AA', color: '#10b981' };
    if (val < 30000) return { label: 'Torrential Monsoon Deflector', grade: 'Grade AAA', color: '#FAB12F' };
    return { label: 'Extreme Hurricane Barrier', grade: 'Grade AAAA+', color: '#c47e00' };
  };

  const pressure = getPressureLabel(testPressure);
  const pct = ((testPressure - 5000) / (35000 - 5000)) * 100;

  return (
    <div style={{ minHeight: '100vh', background: '#f7f7f7', paddingTop: 88 }}>

      {/* ── Hero header ──────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(180deg, #fff 0%, #f7f7f7 100%)',
        borderBottom: '1px solid #ebebeb',
        padding: 'clamp(40px, 7vw, 80px) clamp(16px, 4vw, 40px)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 16px',
            background: 'rgba(250,177,47,0.1)',
            border: '1px solid rgba(250,177,47,0.3)',
            borderRadius: 9999,
            fontSize: 11, fontWeight: 800,
            textTransform: 'uppercase' as const, letterSpacing: '0.1em',
            color: '#c47e00', marginBottom: 20,
          }}>
            <Cpu size={13} color="#FAB12F" />
            AeroShield Material Science Lab
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(28px, 5vw, 52px)',
            fontWeight: 800, color: '#14171c',
            letterSpacing: '-0.02em', lineHeight: 1.2,
            marginBottom: 16,
          }}>
            Rain Protection Material Science
          </h1>
          <p style={{ fontSize: 15, color: '#6b7280', lineHeight: 1.75, maxWidth: 560, margin: '0 auto' }}>
            Explore the engineering behind hydrostatic barriers, wind-shear frames, nano-hydrophobic coatings, and thermal seam welding that make AeroShield products the gold standard.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(32px, 5vw, 64px) clamp(16px, 4vw, 40px)' }}>

        {/* ── Interactive Pressure Gauge ──────────────────────────────── */}
        <div style={{
          background: '#fff',
          borderRadius: 24, border: '1px solid #ebebeb',
          padding: 'clamp(24px, 4vw, 48px)',
          marginBottom: 32,
          boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
        }}>
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'flex-start',
            justifyContent: 'space-between', gap: 16,
            marginBottom: 32, flexWrap: 'wrap',
          }}>
            <div>
              <span style={{
                fontSize: 11, fontWeight: 800, textTransform: 'uppercase' as const,
                letterSpacing: '0.1em', color: '#FAB12F', display: 'block', marginBottom: 6,
              }}>
                ⚡ Interactive Simulator
              </span>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(20px, 3vw, 28px)',
                fontWeight: 800, color: '#14171c',
              }}>
                Hydrostatic Pressure Column Test
              </h2>
              <p style={{ fontSize: 13, color: '#6b7280', marginTop: 6, maxWidth: 420 }}>
                Drag the slider to simulate different water column pressures. See how our product grades hold up.
              </p>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '16px 20px',
              background: 'rgba(250,177,47,0.06)',
              border: '1.5px solid rgba(250,177,47,0.25)',
              borderRadius: 16,
              flexShrink: 0,
            }}>
              <Droplets size={24} color="#FAB12F" />
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase' as const, letterSpacing: '0.08em' }}>
                  Current Rating
                </div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 24, fontWeight: 800, color: '#14171c',
                }}>
                  {testPressure.toLocaleString()} mm
                </div>
              </div>
            </div>
          </div>

          {/* Slider labels */}
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            fontSize: 11, fontWeight: 700, color: '#9ca3af',
            textTransform: 'uppercase' as const, letterSpacing: '0.06em',
            marginBottom: 10,
          }}>
            <span>5,000 mm</span>
            <span>20,000 mm</span>
            <span>35,000 mm</span>
          </div>

          {/* Slider */}
          <div style={{ position: 'relative', marginBottom: 24 }}>
            <div style={{
              height: 8, background: '#f0f0f0',
              borderRadius: 9999, overflow: 'hidden',
            }}>
              <div style={{
                height: '100%', width: `${pct}%`,
                background: 'linear-gradient(90deg, #FAB12F, #c47e00)',
                borderRadius: 9999, transition: 'width 0.1s',
              }} />
            </div>
            <input
              type="range" min="5000" max="35000" step="1000"
              value={testPressure}
              onChange={(e) => setTestPressure(Number(e.target.value))}
              style={{
                position: 'absolute', top: 0, left: 0,
                width: '100%', height: 8,
                opacity: 0, cursor: 'pointer', margin: 0,
              }}
            />
          </div>

          {/* Result card */}
          <div style={{
            background: 'linear-gradient(135deg, #fffdf5, #fff)',
            border: `1.5px solid ${pressure.color}40`,
            borderRadius: 16,
            padding: '24px 28px',
            display: 'flex', alignItems: 'center', gap: 24,
            flexWrap: 'wrap',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: `${pressure.color}15`,
              border: `1.5px solid ${pressure.color}35`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <ShieldCheck size={24} color={pressure.color} />
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 18, fontWeight: 800, color: '#14171c',
                }}>
                  {pressure.label}
                </span>
                <span style={{
                  padding: '3px 12px', background: `${pressure.color}15`,
                  border: `1px solid ${pressure.color}30`,
                  borderRadius: 9999, fontSize: 11, fontWeight: 800, color: pressure.color,
                }}>
                  {pressure.grade}
                </span>
              </div>
              <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>
                AeroShield membranes withstand <strong style={{ color: '#14171c' }}>{testPressure.toLocaleString()} mm</strong> of vertical water pressure before a single drop permeates the barrier — per ISO 811 certification standard.
              </p>
            </div>
            <div style={{
              textAlign: 'center', padding: '12px 20px',
              background: '#fff', borderRadius: 14,
              border: '1px solid #ebebeb', flexShrink: 0,
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase' as const, letterSpacing: '0.08em' }}>
                Standard
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#FAB12F', marginTop: 4 }}>ISO 811</div>
            </div>
          </div>
        </div>

        {/* ── 4 Material Science Cards ───────────────────────────────── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 20, marginBottom: 32,
        }}>
          {[
            {
              icon: Layers, color: '#4f46e5',
              title: 'Dual-Laminated Ripstop Matrix',
              num: '01',
              body: 'High-tenacity 210T & 500D nylon fibers woven in a cross-hatched grid prevent punctures from propagating even against sharp branches or debris.',
              tag: '210T / 500D Nylon',
            },
            {
              icon: Wind, color: '#10b981',
              title: 'Beaufort Wind Shear Engineering',
              num: '02',
              body: 'Aerodynamic dual-canopy vents allow pressure release at 90 km/h gusts. Titanium-fiberglass rib system flexes without permanent deformation.',
              tag: 'Beaufort Scale 9',
            },
            {
              icon: Sparkles, color: '#FAB12F',
              title: 'Nano-Teflon Hydrophobic Coating',
              num: '03',
              body: 'Water contact angle exceeding 115°. Drops form tight spheres and roll off instantly. A single shake clears 98% of surface moisture.',
              tag: '115° Contact Angle',
            },
            {
              icon: Thermometer, color: '#ef4444',
              title: 'Heat-Fused Micro Seam Sealing',
              num: '04',
              body: 'Every stitch hole thermally sealed with 13mm PU seam tape under 400°C hot-air welding. Zero seam leakage — guaranteed by pressure-chamber testing.',
              tag: '400°C Hot-Air Welded',
            },
          ].map(({ icon: Icon, color, title, num, body, tag }) => (
            <div
              key={num}
              style={{
                background: '#fff', borderRadius: 20,
                border: '1px solid #ebebeb', padding: 26,
                transition: 'all 0.3s ease',
                display: 'flex', flexDirection: 'column', gap: 14,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = `${color}40`;
                el.style.boxShadow = `0 16px 40px ${color}15`;
                el.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = '#ebebeb';
                el.style.boxShadow = 'none';
                el.style.transform = 'none';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: `${color}12`, border: `1.5px solid ${color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={22} color={color} />
                </div>
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 28, fontWeight: 800, color: '#f0f0f0',
                  lineHeight: 1,
                }}>
                  {num}
                </span>
              </div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 17, fontWeight: 700, color: '#14171c', lineHeight: 1.3,
              }}>
                {title}
              </h3>
              <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.65, flex: 1 }}>{body}</p>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '4px 12px',
                background: `${color}10`, border: `1px solid ${color}25`,
                borderRadius: 9999, fontSize: 11, fontWeight: 700, color,
              }}>
                <Zap size={11} color={color} /> {tag}
              </span>
            </div>
          ))}
        </div>

        {/* ── Comparison Table ──────────────────────────────────────── */}
        <div style={{
          background: '#fff', borderRadius: 24,
          border: '1px solid #ebebeb', overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
        }}>
          <div style={{
            padding: '24px 32px',
            borderBottom: '1px solid #f0f0f0',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <BarChart3 size={20} color="#FAB12F" />
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20, fontWeight: 700, color: '#14171c',
            }}>
              Waterproof Rating Comparison by Category
            </h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 480 }}>
              <thead>
                <tr style={{ background: '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
                  {['Category', 'Min Rating', 'Max Rating', 'Technology', 'Certification'].map((h) => (
                    <th key={h} style={{
                      padding: '12px 20px', textAlign: 'left',
                      fontSize: 11, fontWeight: 800, color: '#9ca3af',
                      textTransform: 'uppercase', letterSpacing: '0.08em',
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { cat: '☂️ Umbrellas',   min: '3,000',  max: '8,000',  tech: 'UV-Teflon Ripstop', cert: 'ISO 811' },
                  { cat: '🏗️ Tarpaulins',  min: '10,000', max: '30,000', tech: 'PVC/PE Laminate',   cert: 'ISO 811 · UV50+' },
                  { cat: '🧥 Raincoats',   min: '5,000',  max: '20,000', tech: '3L Membrane',       cert: 'ISO 811 · EN 343' },
                  { cat: '🎒 Bag Covers',  min: '2,000',  max: '6,000',  tech: 'Nylon 210T Coated', cert: 'IPX4-IPX6' },
                ].map((row, i) => (
                  <tr key={row.cat} style={{
                    borderBottom: '1px solid #f8f8f8',
                    background: i % 2 === 0 ? '#fff' : '#fafafa',
                  }}>
                    <td style={{ padding: '14px 20px', fontSize: 13, fontWeight: 700, color: '#14171c' }}>{row.cat}</td>
                    <td style={{ padding: '14px 20px', fontSize: 13, color: '#6b7280' }}>{row.min} mm</td>
                    <td style={{ padding: '14px 20px', fontSize: 13, fontWeight: 700, color: '#FAB12F' }}>{row.max} mm</td>
                    <td style={{ padding: '14px 20px', fontSize: 12, color: '#4b5563' }}>
                      <span style={{
                        padding: '3px 10px', background: '#f5f5f5',
                        borderRadius: 8, fontWeight: 600,
                      }}>{row.tech}</span>
                    </td>
                    <td style={{ padding: '14px 20px', fontSize: 12, color: '#c47e00', fontWeight: 700 }}>{row.cert}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <div style={{
          marginTop: 32, padding: '28px 32px',
          background: 'linear-gradient(135deg, #fffdf5, #fff)',
          border: '1.5px solid rgba(250,177,47,0.25)',
          borderRadius: 20,
          display: 'flex', alignItems: 'center', gap: 16,
          flexWrap: 'wrap', justifyContent: 'space-between',
        }}>
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 18, fontWeight: 700, color: '#14171c', marginBottom: 6,
            }}>
              Ready to Browse Real Products?
            </h4>
            <p style={{ fontSize: 13, color: '#6b7280' }}>
              Apply these material science insights to our 160-product catalog.
            </p>
          </div>
          <button
            className="btn-gold"
            onClick={() => onNavigate?.('products')}
            style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}
          >
            Browse Catalog <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <Footer onNavigate={onNavigate ?? (() => {})} />
    </div>
  );
};
