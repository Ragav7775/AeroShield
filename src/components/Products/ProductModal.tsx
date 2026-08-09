import React from 'react';
import type { Product } from '../../data/products/types';
import { X, Tag, Info, FileText, Shield } from 'lucide-react';
import { lockBodyScroll, unlockBodyScroll } from '../../utils/scrollLock';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  umbrellas:  'Umbrella',
  tarpaulins: 'Tarpaulin',
  raincoats:  'Raincoat & Poncho',
  bagCovers:  'Bag Rain Cover',
};

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  umbrellas:  'Engineered for superior wind resistance and waterproof performance. Features high-density canopy fabrics and corrosion-resistant frame ribs.',
  tarpaulins: 'Heavy-duty polyethylene or PVC sheets with reinforced brass grommets and UV-stabilized coatings for outdoor and industrial use.',
  raincoats:  'Breathable 3-layer technical membranes with fully taped seams, adjustable hoods, and packable constructions for active use.',
  bagCovers:  'Form-fitting waterproof covers with reflective safety bands, elastic perimeter seals, and compression storage pouches.',
};

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [imgError, setImgError] = React.useState(false);

  React.useEffect(() => {
    if (!product) return;
    lockBodyScroll();
    return () => {
      unlockBodyScroll();
    };
  }, [product]);

  if (!product) return null;

  const catLabel = CATEGORY_LABELS[product.category] ?? product.category;
  const catDesc  = CATEGORY_DESCRIPTIONS[product.category] ?? '';

  return (
    <div
      className="product-modal-overlay"
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(20,23,28,0.65)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
        animation: 'fadeInUp 0.3s ease-out',
        overflow: 'hidden',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 840,
          maxHeight: '85vh',
          background: '#fff',
          borderRadius: 24,
          border: '1px solid rgba(250,177,47,0.25)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(250,177,47,0.1)',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header (Pinned) */}
        <div style={{
          padding: '20px 28px',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'linear-gradient(180deg, #fffdf7 0%, #fff 100%)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{
              padding: '4px 14px',
              background: 'rgba(250,177,47,0.12)',
              color: '#c47e00',
              border: '1px solid rgba(250,177,47,0.3)',
              borderRadius: 9999, fontSize: 11, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.08em',
            }}>
              {catLabel}
            </span>
            {product.discount && (
              <span style={{
                display: 'flex', alignItems: 'center', gap: 4,
                padding: '4px 10px', background: '#FAB12F',
                borderRadius: 9999, fontSize: 11, fontWeight: 800, color: '#14171c',
              }}>
                <Tag size={11} /> {product.discount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              width: 36, height: 36,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: '#f5f5f5', border: '1.5px solid #e5e7eb',
              borderRadius: 10, cursor: 'pointer', color: '#6b7280',
              transition: 'all 0.2s',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body (Scroll Container with Lenis Prevent) */}
        <div style={{ overflowY: 'auto', flex: 1, minHeight: 0 }} className="product-modal-scroll-body" data-lenis-prevent="true">
          <div className="product-modal-grid">
            {/* Left: image */}
            <div style={{
              background: '#f9fafb',
              borderRight: '1px solid #f0f0f0',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              minHeight: 320, padding: 24,
            }}>
              {!imgError ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  style={{ width: '100%', maxHeight: 380, objectFit: 'contain', borderRadius: 12 }}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  gap: 12, color: '#9ca3af',
                }}>
                  <span style={{ fontSize: 64 }}>🌧️</span>
                  <span style={{ fontSize: 13 }}>Image unavailable</span>
                </div>
              )}
            </div>

            {/* Right: info */}
            <div style={{ padding: '28px 28px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 22, fontWeight: 700,
                  color: '#14171c', lineHeight: 1.3, marginBottom: 8,
                }}>
                  {product.name}
                </h2>

                {(product.brand || product.color) && (
                  <p style={{ fontSize: 13, color: '#9ca3af', fontWeight: 500, marginBottom: 12 }}>
                    {[product.brand, product.color].filter(Boolean).join(' · ')}
                  </p>
                )}

                {/* Price block */}
                <div style={{
                  background: '#fffdf7',
                  border: '1.5px solid rgba(250,177,47,0.25)',
                  borderRadius: 14, padding: '16px 20px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                    <span style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 32, fontWeight: 800, color: '#14171c',
                    }}>
                      {product.discounted_price}
                    </span>
                    {product.price && product.price !== product.discounted_price && (
                      <span style={{ fontSize: 15, color: '#9ca3af', textDecoration: 'line-through', fontWeight: 500 }}>
                        {product.price}
                      </span>
                    )}
                  </div>
                  {product.discount && (
                    <p style={{ fontSize: 12, color: '#c47e00', fontWeight: 700, marginTop: 4 }}>
                      You save {product.discount} on this product
                    </p>
                  )}
                </div>
              </div>

              {/* Category tech description */}
              <div style={{
                background: '#f9fafb',
                borderRadius: 12, padding: '14px 16px',
                border: '1px solid #f0f0f0',
              }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: '#FAB12F', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Info size={13} color="#FAB12F" /> Technical Category
                </p>
                <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.6 }}>{catDesc}</p>
              </div>

              {/* Notice banner */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '12px 16px',
                background: 'rgba(250,177,47,0.06)',
                border: '1px solid rgba(250,177,47,0.2)',
                borderRadius: 12, marginTop: 'auto',
              }}>
                <Shield size={16} color="#c47e00" style={{ flexShrink: 0 }} />
                <p style={{ fontSize: 11, color: '#6b7280', lineHeight: 1.5 }}>
                  <strong style={{ color: '#c47e00' }}>AeroShield Showcase</strong> — This is a technical product display. No direct purchases or orders are processed on this platform.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 28px',
          borderTop: '1px solid #f0f0f0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: '#fafafa', gap: 12, flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: 12, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FileText size={14} color="#FAB12F" />
            AeroShield Technical Spec Sheet · ID: {product.id}
          </span>
          <button
            onClick={onClose}
            className="btn-gold"
            style={{ padding: '10px 24px', fontSize: 12 }}
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        .product-modal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
        }
        @media (max-width: 640px) {
          .product-modal-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
