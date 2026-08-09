import React, { useState, useEffect, useCallback } from 'react';
import { HeroCanvas } from '../components/HeroCanvas/HeroCanvas';
import { Footer } from '../components/Footer/Footer';
import {
  Umbrella, Layers, Shirt, Briefcase,
  Wind, Droplets, Shield, CheckCircle,
  Star, ArrowRight, Zap,
} from 'lucide-react';
import './HomePage.css';

interface HomePageProps { onNavigate: (page: string) => void; }

/* ── Data ─────────────────────────────────────────────────────────────────── */
const CATEGORIES = [
  {
    id: 'umbrellas', icon: Umbrella, label: 'Umbrellas', count: 40,
    desc: 'Windproof 2-fold to oversized golf canopies. Beaufort 9 certified.'
  },
  {
    id: 'tarpaulins', icon: Layers, label: 'Tarpaulins', count: 40,
    desc: 'Heavy-duty UV-stabilised PE & PVC tarps for camp, farm & industry.'
  },
  {
    id: 'raincoats', icon: Shirt, label: 'Raincoats', count: 40,
    desc: 'Breathable 3-layer storm-ready coats with sealed seams.'
  },
  {
    id: 'bagCovers', icon: Briefcase, label: 'Bag Covers', count: 40,
    desc: 'Elastic-seal reflective covers for every backpack size.'
  },
];

const BRANDS = [
  'Kenneth Cole', 'STORITE', 'Fendo', 'ZEEL', 'Spotview', 'ASHOKAPAULIN',
  'GRATITUDE ROCK', 'ShieldX', 'YZ7', 'Colorblock', 'STORITE Pro', 'Freven',
  'Kenneth Cole', 'STORITE', 'Fendo', 'ZEEL', 'Spotview', 'ASHOKAPAULIN',
];

const QUALITY = [
  { icon: Droplets, title: 'Hydrostatic Tested', desc: 'Products rated up to 30,000 mm water column resistance, independently verified per ISO 811.' },
  { icon: Wind, title: 'Wind Scale Certified', desc: 'Beaufort-scale tested frames that hold under 90 km/h gusts without inversion or deformation.' },
  { icon: Zap, title: 'Aerospace Composites', desc: 'Titanium-fiberglass ribs — 60% lighter than steel, 3× stronger under storm-level flex.' },
  { icon: CheckCircle, title: 'Showcase Only', desc: 'Pure product intelligence — browse, compare, decide. Zero commerce, zero friction.' },
];

const REVIEWS = [
  {
    name: 'Arjun Mehta', role: 'Equipment Reviewer', stars: 5,
    text: 'Most comprehensive rain-gear catalog I\'ve seen. Spec depth is absolutely unmatched.'
  },
  {
    name: 'Priya Srinivasan', role: 'Procurement Specialist', stars: 5,
    text: 'Used AeroShield to spec our monsoon protection order. Saved hours of research.'
  },
  {
    name: 'Rahul Nair', role: 'Trekking Enthusiast', stars: 5,
    text: 'Finding wind-rated umbrellas with proper specs was impossible — until AeroShield.'
  },
  {
    name: 'Deepa Krishnan', role: 'Outdoor Events Manager', stars: 5,
    text: 'Compared 8 tarpaulins side-by-side in minutes. Perfect for bulk planning.'
  },
];

/* ── InView hook ──────────────────────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  const [targetNode, setTargetNode] = useState<HTMLDivElement | null>(null);

  const setRef = useCallback((el: HTMLDivElement | null) => {
    setTargetNode(el);
  }, []);

  useEffect(() => {
    if (!targetNode) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(targetNode);
    return () => obs.disconnect();
  }, [targetNode, threshold]);

  return [setRef, visible, targetNode] as const;
}

/* ══════════════════════════════════════════════════════════════════════════ */
export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [catsRef, catsVisible, catsNode] = useInView(0.1);
  const [brandRef, brandVisible] = useInView(0.05);
  const [qualRef, qualVisible] = useInView(0.1);
  const [revsRef, revsVisible] = useInView(0.08);
  const [ctaRef, ctaVisible] = useInView(0.15);

  return (
    <div className="homepage-root">

      {/* ═══ HERO CANVAS (600vh scroll track) ═══════════════════════════════ */}
      <HeroCanvas
        onNavigateFeatures={() => catsNode?.scrollIntoView({ behavior: 'smooth' })}
      />

      {/* ═══ ALL BELOW HAS solid background, z-index:1 ══════════════════════ */}

      {/* ─── SECTION 2: Category Cards ────────────────────────────────────── */}
      <section ref={catsRef} id="features" className="hp-section hp-cats-section">
        <div className="hp-inner">
          <div className={`hp-section-header fade-up ${catsVisible ? 'in' : ''}`}>
            <span className="badge-gold">Four Product Lines</span>
            <h2 className="heading-luxury hp-section-title">Every Rain Need, Covered</h2>
            <div className="divider-gold" style={{ margin: '12px auto 0' }} />
            <p className="hp-section-sub">
              160 products across 4 precision-engineered categories — from compact travel umbrellas to industrial tarps.
            </p>
          </div>

          <div className="cats-grid">
            {CATEGORIES.map((cat, i) => (
              <div
                key={cat.id}
                className={`cat-card fade-up ${catsVisible ? 'in' : ''}`}
                style={{ transitionDelay: `${i * 100}ms` }}
                onClick={() => onNavigate('products')}
                role="button" tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onNavigate('products')}
              >
                <div className="cat-icon-wrap">
                  <cat.icon size={24} color="#FAB12F" />
                </div>
                <h3 className="cat-title">{cat.label}</h3>
                <p className="cat-desc">{cat.desc}</p>
                <div className="cat-footer">
                  <span className="cat-count">{cat.count} products</span>
                  <span className="cat-link">Browse <ArrowRight size={12} /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 3: Brand Marquee ─────────────────────────────────────── */}
      <section ref={brandRef} className="hp-section hp-brands-section">
        <div className={`brand-header fade-up ${brandVisible ? 'in' : ''}`}>
          <p className="brand-eyebrow">Brands Showcased in Our Catalog</p>
        </div>
        <div className="marquee-track">
          <div className="marquee-inner">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <span key={i} className="marquee-item">
                <Shield size={13} color="#FAB12F" style={{ flexShrink: 0 }} />
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: Quality ───────────────────────────────────────────── */}
      <section ref={qualRef} className="hp-section hp-quality-section">
        <div className="hp-inner">
          <div className="quality-grid">
            {/* Left */}
            <div className={`fade-up ${qualVisible ? 'in' : ''}`}>
              <span className="badge-gold">Engineering Excellence</span>
              <h2 className="heading-luxury hp-section-title" style={{ textAlign: 'left', marginTop: 16 }}>
                Why AeroShield Stands Apart
              </h2>
              <div className="divider-gold" style={{ margin: '16px 0' }} />
              <p className="hp-quality-intro">
                Every product passes rigorous data filters — real prices, live discounts, proven brand credentials. No filler, no guesswork.
              </p>
              <div className="quality-points">
                {QUALITY.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="quality-point">
                    <div className="quality-icon">
                      <Icon size={17} color="#FAB12F" />
                    </div>
                    <div>
                      <strong className="quality-point-title">{title}</strong>
                      <p className="quality-point-desc">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — stats */}
            <div className={`stat-tiles fade-up ${qualVisible ? 'in' : ''}`} style={{ transitionDelay: '120ms' }}>
              {[
                { val: '160+', label: 'Products Catalogued' },
                { val: '40', label: 'Products Per Category' },
                { val: '82%', label: 'Avg Max Discount Found' },
                { val: '4', label: 'Rain Protection Types' },
              ].map(({ val, label }) => (
                <div key={label} className="stat-tile">
                  <div className="stat-val">{val}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: Reviews ───────────────────────────────────────────── */}
      <section ref={revsRef} className="hp-section hp-reviews-section">
        <div className="hp-inner">
          <div className={`hp-section-header fade-up ${revsVisible ? 'in' : ''}`}>
            <span className="badge-gold">Community Reviews</span>
            <h2 className="heading-luxury hp-section-title">Trusted by Enthusiasts</h2>
          </div>
          <div className="reviews-grid">
            {REVIEWS.map((r, i) => (
              <div
                key={r.name}
                className={`review-card luxury-card fade-up ${revsVisible ? 'in' : ''}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="review-stars">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <Star key={j} size={13} fill="#FAB12F" color="#FAB12F" />
                  ))}
                </div>
                <p className="review-text">"{r.text}"</p>
                <div className="review-author">
                  <div className="review-avatar">{r.name[0]}</div>
                  <div>
                    <div className="review-name">{r.name}</div>
                    <div className="review-role">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: CTA ───────────────────────────────────────────────── */}
      <section ref={ctaRef} className="hp-section hp-cta-section">
        <div className={`cta-wrap fade-up ${ctaVisible ? 'in' : ''}`}>
          <span className="cta-pill">
            <Umbrella size={13} /> Start Exploring
          </span>
          <h2 className="heading-luxury cta-title">
            Ready to Find Your Perfect Rain Shield?
          </h2>
          <p className="cta-desc">
            Browse 160 thoroughly-documented products. Compare specs, explore materials, and make an informed choice — no purchase required.
          </p>
          <div className="cta-btns">
            <button className="btn-gold" onClick={() => onNavigate('products')}>
              Browse All Products <ArrowRight size={15} />
            </button>
            <button className="btn-ghost" onClick={() => onNavigate('compare')}>
              Compare Products
            </button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────────────────── */}
      <Footer onNavigate={onNavigate ?? (() => { })} />
    </div>
  );
};
