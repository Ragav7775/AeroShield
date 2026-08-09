import React from 'react';
import type { Product } from '../data/products';
import { getProducts } from '../data/products';
import { Footer } from '../components/Footer/Footer';
import { ArrowLeft, Plus, Trash2, Tag, Shield, ArrowRight } from 'lucide-react';

interface ComparisonPageProps {
  onNavigate: (page: string) => void;
  comparedProducts: Product[];
  setComparedProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const CATEGORY_LABELS: Record<string, string> = {
  umbrellas:  'Umbrella',
  tarpaulins: 'Tarpaulin',
  raincoats:  'Raincoat',
  bagCovers:  'Bag Cover',
};

export const ComparisonPage: React.FC<ComparisonPageProps> = ({
  onNavigate,
  comparedProducts,
  setComparedProducts,
}) => {
  const allProducts = getProducts();

  const handleRemove = (id: string) =>
    setComparedProducts((prev) => prev.filter((p) => p.id !== id));

  const handleAddQuick = (product: Product) => {
    if (comparedProducts.length >= 4) {
      alert('Maximum 4 products allowed for comparison.');
      return;
    }
    if (!comparedProducts.some((p) => p.id === product.id)) {
      setComparedProducts((prev) => [...prev, product]);
    }
  };

  const parsePrice = (s: string) => parseFloat(s.replace(/[₹,\s]/g, '')) || 0;
  const bestPriceId = comparedProducts.length > 0
    ? comparedProducts.reduce((best, p) =>
        parsePrice(p.discounted_price) < parsePrice(best.discounted_price) ? p : best
      ).id
    : null;

  return (
    <div style={{ minHeight: '100vh', background: '#f7f7f7', paddingTop: 88 }}>
      {/* Hero strip */}
      <div style={{
        background: 'linear-gradient(180deg, #fff 0%, #f7f7f7 100%)',
        borderBottom: '1px solid #ebebeb',
        padding: '48px 0 36px',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
          <button
            onClick={() => onNavigate('products')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#c47e00', fontWeight: 700, fontSize: 12,
              textTransform: 'uppercase', letterSpacing: '0.08em',
              marginBottom: 16,
            }}
          >
            <ArrowLeft size={14} /> Back to Catalog
          </button>
          <span className="badge-gold" style={{ display: 'block', marginBottom: 14 }}>Side-by-Side Analysis</span>
          <h1 className="heading-luxury" style={{ fontSize: 'clamp(28px, 4vw, 48px)', color: '#14171c' }}>
            Product Comparison
          </h1>
          <p style={{ fontSize: 15, color: '#6b7280', marginTop: 10 }}>
            Compare up to 4 products — pricing, category, brand and color side-by-side.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 32px 64px' }}>

        {/* Quick Add */}
        {comparedProducts.length < 4 && (
          <div style={{
            background: '#fff', borderRadius: 16, border: '1px solid #ebebeb',
            padding: '20px 24px', marginBottom: 24,
            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
          }}>
            <p style={{
              fontSize: 11, fontWeight: 800, textTransform: 'uppercase',
              letterSpacing: '0.1em', color: '#9ca3af', marginBottom: 14,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <Plus size={13} color="#FAB12F" />
              Quick Add ({comparedProducts.length}/4 selected)
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {allProducts
                .filter((p) => !comparedProducts.some((cp) => cp.id === p.id))
                .slice(0, 8)
                .map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleAddQuick(p)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '7px 14px',
                      background: '#f5f5f5', border: '1.5px solid #e5e7eb',
                      borderRadius: 10, fontSize: 12, fontWeight: 600,
                      color: '#4b5563', cursor: 'pointer',
                      transition: 'all 0.2s',
                      maxWidth: 200, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget).style.borderColor = '#FAB12F'; (e.currentTarget).style.background = 'rgba(250,177,47,0.06)'; }}
                    onMouseLeave={(e) => { (e.currentTarget).style.borderColor = '#e5e7eb'; (e.currentTarget).style.background = '#f5f5f5'; }}
                  >
                    <Plus size={12} color="#FAB12F" />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 140 }}>{p.name}</span>
                  </button>
                ))}
            </div>
          </div>
        )}

        {comparedProducts.length === 0 ? (
          /* Empty state */
          <div style={{
            textAlign: 'center', padding: '80px 32px',
            background: '#fff', borderRadius: 24,
            border: '1px solid #ebebeb',
          }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>⚖️</div>
            <h2 className="heading-luxury" style={{ fontSize: 28, marginBottom: 12, color: '#14171c' }}>
              No Products Selected
            </h2>
            <p style={{ fontSize: 15, color: '#6b7280', maxWidth: 400, margin: '0 auto 28px', lineHeight: 1.65 }}>
              Head to the Products catalog and click "Compare" on up to 4 items to see them side-by-side here.
            </p>
            <button className="btn-gold" onClick={() => onNavigate('products')}>
              Browse Products <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          /* Comparison table */
          <div style={{
            background: '#fff', borderRadius: 20,
            border: '1px solid #ebebeb',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
          }}>
            <div style={{ overflowX: 'auto' }} className="compare-table-wrap">
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 500 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
                    <th className="sticky-col-header" style={{
                      padding: '16px 20px', textAlign: 'left', fontSize: 11,
                      fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em',
                      color: '#9ca3af', width: 160, position: 'sticky', left: 0,
                      background: '#fafafa', borderRight: '1px solid #f0f0f0', zIndex: 10,
                    }}>
                      Specification
                    </th>
                    {comparedProducts.map((prod) => (
                      <th key={prod.id} style={{ padding: '16px 16px', verticalAlign: 'top', borderRight: '1px solid #f0f0f0', minWidth: 200 }}>
                        <div style={{ position: 'relative' }}>
                          <button
                            onClick={() => handleRemove(prod.id)}
                            style={{
                              position: 'absolute', top: 0, right: 0,
                              width: 28, height: 28, borderRadius: 8,
                              background: '#fff3f3', border: '1px solid #fecdd3',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              cursor: 'pointer', color: '#ef4444',
                            }}
                          >
                            <Trash2 size={13} />
                          </button>

                          {/* Product image */}
                          <div className="product-compare-img-box" style={{
                            width: '100%', height: 110,
                            background: '#f9fafb', borderRadius: 12,
                            overflow: 'hidden', marginBottom: 10,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: '1px solid #f0f0f0',
                          }}>
                            <img
                              src={prod.image_url}
                              alt={prod.name}
                              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', padding: 6 }}
                              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                            />
                          </div>

                          <span style={{
                            display: 'inline-block', fontSize: 10, fontWeight: 800,
                            textTransform: 'uppercase', letterSpacing: '0.08em',
                            color: '#c47e00', background: 'rgba(250,177,47,0.1)',
                            border: '1px solid rgba(250,177,47,0.25)',
                            borderRadius: 9999, padding: '2px 10px', marginBottom: 4,
                          }}>
                            {CATEGORY_LABELS[prod.category] ?? prod.category}
                          </span>

                          <p style={{
                            fontSize: 12, fontWeight: 700, color: '#14171c',
                            lineHeight: 1.4,
                            display: '-webkit-box', WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical', overflow: 'hidden',
                          }}>
                            {prod.name}
                          </p>

                          {bestPriceId === prod.id && (
                            <span style={{
                              display: 'inline-flex', alignItems: 'center', gap: 4,
                              marginTop: 6, padding: '3px 10px',
                              background: 'rgba(250,177,47,0.15)', color: '#c47e00',
                              border: '1px solid rgba(250,177,47,0.3)',
                              borderRadius: 9999, fontSize: 10, fontWeight: 800,
                            }}>
                              <Shield size={10} /> Best Price
                            </span>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {/* Price rows */}
                  {[
                    {
                      label: 'Discounted Price',
                      render: (p: Product) => (
                        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 800, color: '#14171c' }}>
                          {p.discounted_price}
                        </span>
                      ),
                    },
                    {
                      label: 'Original Price',
                      render: (p: Product) => (
                        <span style={{ fontSize: 13, color: '#9ca3af', textDecoration: 'line-through' }}>
                          {p.price || '—'}
                        </span>
                      ),
                    },
                    {
                      label: 'Discount',
                      render: (p: Product) => (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 12px', background: '#FAB12F', borderRadius: 9999, fontSize: 11, fontWeight: 800, color: '#14171c' }}>
                          <Tag size={10} /> {p.discount || '—'}
                        </span>
                      ),
                    },
                    {
                      label: 'Brand',
                      render: (p: Product) => (
                        <span style={{ fontSize: 13, fontWeight: 600, color: '#4b5563' }}>
                          {p.brand || '—'}
                        </span>
                      ),
                    },
                    {
                      label: 'Color / Size',
                      render: (p: Product) => (
                        <span style={{ fontSize: 13, color: '#6b7280' }}>
                          {p.color || '—'}
                        </span>
                      ),
                    },
                    {
                      label: 'Category',
                      render: (p: Product) => (
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#c47e00' }}>
                          {CATEGORY_LABELS[p.category] ?? p.category}
                        </span>
                      ),
                    },
                  ].map(({ label, render }, rowIdx) => (
                    <tr
                      key={label}
                      style={{ borderBottom: '1px solid #f5f5f5', background: rowIdx % 2 === 0 ? '#fff' : '#fafafa' }}
                    >
                      <td className="sticky-col-cell" style={{
                        padding: '14px 20px', fontSize: 12, fontWeight: 700,
                        color: '#6b7280', position: 'sticky', left: 0,
                        background: rowIdx % 2 === 0 ? '#fff' : '#fafafa',
                        borderRight: '1px solid #f0f0f0', zIndex: 10,
                      }}>
                        {label}
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} style={{ padding: '14px 16px', textAlign: 'center', borderRight: '1px solid #f0f0f0' }}>
                          {render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div style={{
              padding: '16px 20px',
              borderTop: '1px solid #f0f0f0',
              background: '#fafafa',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: 12, flexWrap: 'wrap',
            }}>
              <span style={{ fontSize: 12, color: '#9ca3af' }}>
                Comparing {comparedProducts.length} product{comparedProducts.length !== 1 ? 's' : ''}
              </span>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={() => setComparedProducts([])}
                  className="btn-ghost"
                  style={{ fontSize: 12, padding: '8px 18px' }}
                >
                  Clear All
                </button>
                <button className="btn-gold" onClick={() => onNavigate('products')} style={{ fontSize: 12, padding: '8px 18px' }}>
                  Add More Products
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />

      {/* Mobile responsive override */}
      <style>{`
        @media (max-width: 640px) {
          .compare-table-wrap table { min-width: 600px !important; }
          .compare-table-wrap th, .compare-table-wrap td { padding: 10px 8px !important; }
          .sticky-col-header, .sticky-col-cell { width: 120px !important; min-width: 120px !important; }
          .product-compare-img-box { height: 90px !important; }
        }
      `}</style>
    </div>
  );
};
