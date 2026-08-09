import { Wind, Feather, Zap, ShieldCheck, ChevronDown, Layers } from 'lucide-react';
import './ScrollText.css';

interface TextSection {
  id: string;
  start: number;
  end: number;
  badge?: string;
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  description: string;
  alignment: 'center' | 'left' | 'right';
  showCta?: boolean;
}

const SECTIONS: TextSection[] = [
  {
    id: 'hero',
    start: 0.0, end: 0.12,
    badge: 'AeroShield Collection',
    title: 'Rain Protection, Redefined',
    subtitle: 'Where engineering meets elegance.',
    description: 'Discover our curated selection of premium umbrellas, tarpaulins, raincoats & bag covers — built to perform in any storm.',
    alignment: 'center',
    showCta: true,
  },
  {
    id: 'storm',
    start: 0.16, end: 0.30,
    badge: 'Aerodynamic Integrity',
    icon: <Wind size={16} color="#c47e00" />,
    title: 'Beaufort Wind Certified',
    description: 'Wind-tunnel tested frames engineered to hold form against gusts up to 90 km/h — without buckling or inverting.',
    alignment: 'left',
  },
  {
    id: 'carbon',
    start: 0.35, end: 0.50,
    badge: 'Advanced Composites',
    icon: <Feather size={16} color="#c47e00" />,
    title: 'Titanium-Fiberglass Ribs',
    description: 'Ultra-light aerospace alloy rib structures absorb storm-level tension while maintaining elegant, compact proportions.',
    alignment: 'right',
  },
  {
    id: 'hydro',
    start: 0.55, end: 0.70,
    badge: 'Hydrostatic Matrix',
    icon: <Zap size={16} color="#c47e00" />,
    title: '30,000mm Water Column',
    description: 'Dual-laminated nano-polyurethane coatings seal every micro-thread — blocking the heaviest monsoon rains.',
    alignment: 'left',
  },
  {
    id: 'multi',
    start: 0.75, end: 0.87,
    badge: 'Four Categories',
    icon: <Layers size={16} color="#c47e00" />,
    title: 'Umbrellas · Tarps · Coats · Covers',
    description: 'From compact 96cm travel umbrellas to 6m × 8m industrial tarps — AeroShield covers every rain protection need.',
    alignment: 'right',
  },
  {
    id: 'cta-summary',
    start: 0.90, end: 1.0,
    badge: 'Technical Showcase',
    icon: <ShieldCheck size={16} color="#c47e00" />,
    title: 'Explore the Collection',
    description: 'Browse 160+ products with precise data — weight, dimensions, material, waterproof rating, and wind-scale certification.',
    alignment: 'center',
    showCta: true,
  },
];

interface ScrollTextProps { progress: number; }

export function ScrollText({ progress }: ScrollTextProps) {
  const scrollDown = () => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
  const scrollToFeatures = () => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="scroll-text-overlay-container">
      {SECTIONS.map((section) => {
        const fade = 0.035;
        let opacity = 0, ty = 0, blur = 0;
        const inRange = progress >= section.start && progress <= section.end;
        if (inRange) {
          opacity = 1;
          if (progress < section.start + fade) {
            const f = (progress - section.start) / fade;
            opacity = f; ty = (1 - f) * 30; blur = (1 - f) * 8;
          } else if (progress > section.end - fade) {
            const f = (section.end - progress) / fade;
            opacity = f; ty = (1 - f) * -30; blur = (1 - f) * 8;
          }
        }

        const iCenter = section.alignment === 'center';
        const transformStr = iCenter
          ? `translate(-50%, calc(-50% + ${ty}px))`
          : `translateY(calc(-50% + ${ty}px))`;

        return (
          <div
            key={section.id}
            className={`scroll-text-slot align-${section.alignment}`}
            style={{
              opacity,
              filter: `blur(${blur}px)`,
              transform: transformStr,
              pointerEvents: opacity > 0.4 ? 'auto' : 'none',
              transition: 'opacity 0.15s linear, filter 0.15s linear',
            }}
          >
            <div className="glass-panel">
              {/* Badge */}
              {section.badge && (
                <div style={{ marginBottom: 12 }}>
                  <span className="scroll-card-badge">
                    {section.icon}
                    {section.badge}
                  </span>
                </div>
              )}

              <h2 className="scroll-card-title">{section.title}</h2>
              {section.subtitle && <p className="scroll-card-subtitle">{section.subtitle}</p>}
              <p className="scroll-card-desc" style={{ marginTop: 12 }}>{section.description}</p>

              {section.showCta && (
                <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
                  <button className="btn-gold" onClick={scrollToFeatures}>
                    Explore Categories
                  </button>
                  <button className="btn-ghost" onClick={scrollDown}>
                    Scroll Down <ChevronDown size={15} style={{ marginLeft: 2 }} />
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
