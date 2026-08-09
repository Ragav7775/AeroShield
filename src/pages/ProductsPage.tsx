import React, { useState, useMemo } from 'react';
import type { ProductCategory, Product } from '../data/products/types';
import { getProducts } from '../data/products';
import { ProductCard } from '../components/Products/ProductCard';
import { ProductModal } from '../components/Products/ProductModal';
import { Footer } from '../components/Footer/Footer';
import { Search, SlidersHorizontal, Umbrella, Layers, Shirt, Briefcase, GitCompare, X } from 'lucide-react';

interface ProductsPageProps {
  onNavigate: (page: string) => void;
  comparedProducts: Product[];
  setComparedProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const CATEGORIES = [
  { id: 'all',        label: 'All Products', icon: Layers },
  { id: 'umbrellas',  label: 'Umbrellas',    icon: Umbrella },
  { id: 'tarpaulins', label: 'Tarpaulins',   icon: Layers },
  { id: 'raincoats',  label: 'Raincoats',    icon: Shirt },
  { id: 'bagCovers',  label: 'Bag Covers',   icon: Briefcase },
];

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate, comparedProducts, setComparedProducts,
}) => {
  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [search, setSearch]     = useState('');
  const [sortBy, setSortBy]     = useState<'default' | 'price_asc' | 'price_desc' | 'discount'>('default');
  const [active, setActive]     = useState<Product | null>(null);
  const [page, setPage]         = useState(1);
  const PER_PAGE = 12;

  const allProducts = useMemo(() => getProducts(), []);

  const parsePrice = (p: string) => {
    const n = parseFloat(p.replace(/[₹,\s]/g, ''));
    return isNaN(n) ? 0 : n;
  };
  const parseDiscount = (d: string) => {
    const n = parseFloat(d.replace('%', ''));
    return isNaN(n) ? 0 : n;
  };

  const filtered = useMemo(() => {
    let list = allProducts.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const q = search.toLowerCase();
      const matchSearch = !q || p.name.toLowerCase().includes(q) || (p.brand || '').toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (sortBy === 'price_asc')   list = [...list].sort((a, b) => parsePrice(a.discounted_price) - parsePrice(b.discounted_price));
    if (sortBy === 'price_desc')  list = [...list].sort((a, b) => parsePrice(b.discounted_price) - parsePrice(a.discounted_price));
    if (sortBy === 'discount')    list = [...list].sort((a, b) => parseDiscount(b.discount) - parseDiscount(a.discount));
    return list;
  }, [allProducts, category, search, sortBy]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const visible    = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleCategory = (c: ProductCategory | 'all') => { setCategory(c); setPage(1); };
  const handleSearch   = (v: string) => { setSearch(v); setPage(1); };

  const toggleCompare = (prod: Product) => {
    setComparedProducts((prev) => {
      if (prev.some((p) => p.id === prod.id)) return prev.filter((p) => p.id !== prod.id);
      if (prev.length >= 4) { alert('Max 4 products for comparison.'); return prev; }
      return [...prev, prod];
    });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7f7f7', paddingTop: 88 }}>

      {/* ── Page hero strip ─────────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(180deg, #fff 0%, #f7f7f7 100%)',
        borderBottom: '1px solid #ebebeb',
        padding: '48px 0 36px',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', textAlign: 'center' }}>
          <span className="badge-gold" style={{ marginBottom: 16 }}>AeroShield Collection</span>
          <h1 className="heading-luxury" style={{ fontSize: 'clamp(32px, 5vw, 52px)', color: '#14171c', marginTop: 12 }}>
            Rain Protection Catalog
          </h1>
          <p style={{ fontSize: 16, color: '#6b7280', maxWidth: 540, margin: '12px auto 0', lineHeight: 1.65 }}>
            Browse {allProducts.length} products across Umbrellas, Tarpaulins, Raincoats and Bag Covers — with real pricing and discount data.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 32px 64px' }}>

        {/* ── Controls Row ─────────────────────────────────────────────────── */}
        <div style={{
          background: '#fff',
          borderRadius: 16, border: '1px solid #ebebeb',
          padding: '20px 24px',
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'center', gap: 16, marginBottom: 28,
          boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        }}>
          {/* Category tabs */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1, minWidth: 200 }}>
            {CATEGORIES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleCategory(id as ProductCategory | 'all')}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '8px 16px', borderRadius: 10, border: 'none',
                  fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: category === id ? '#FAB12F' : '#f5f5f5',
                  color: category === id ? '#14171c' : '#4b5563',
                  boxShadow: category === id ? '0 4px 12px rgba(250,177,47,0.3)' : 'none',
                }}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div style={{ position: 'relative', minWidth: 240 }}>
            <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            <input
              className="input-luxury"
              style={{ paddingLeft: 38, minWidth: 240 }}
              placeholder="Search products, brands…"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          {/* Sort */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <SlidersHorizontal size={15} color="#FAB12F" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'default' | 'price_asc' | 'price_desc' | 'discount')}
              style={{
                padding: '10px 14px', background: '#f9f9f9',
                border: '1.5px solid #e5e7eb', borderRadius: 10,
                fontSize: 13, fontWeight: 600, color: '#14171c',
                outline: 'none', cursor: 'pointer',
              }}
            >
              <option value="default">Default Order</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="discount">Biggest Discount First</option>
            </select>
          </div>
        </div>

        {/* ── Comparison floating banner ─────────────────────────────────── */}
        {comparedProducts.length > 0 && (
          <div style={{
            position: 'sticky', top: 80, zIndex: 40,
            background: '#14171c', borderRadius: 14,
            padding: '14px 20px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 12, marginBottom: 20,
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{
                background: '#FAB12F', color: '#14171c', fontSize: 12, fontWeight: 800,
                borderRadius: 9999, padding: '3px 10px',
              }}>
                {comparedProducts.length} / 4 Selected
              </span>
              <span style={{ fontSize: 13, color: '#d1d5db', fontWeight: 500 }}>
                Ready for side-by-side comparison
              </span>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <button
                onClick={() => setComparedProducts([])}
                style={{ background: 'transparent', border: 'none', color: '#9ca3af', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
              >
                <X size={14} /> Clear
              </button>
              <button
                onClick={() => onNavigate('compare')}
                className="btn-gold"
                style={{ padding: '9px 20px', fontSize: 12 }}
              >
                <GitCompare size={14} /> Compare Now
              </button>
            </div>
          </div>
        )}

        {/* ── Result count ─────────────────────────────────────────────────── */}
        <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 14, color: '#9ca3af', fontWeight: 500 }}>
            Showing <strong style={{ color: '#14171c' }}>{visible.length}</strong> of <strong style={{ color: '#14171c' }}>{filtered.length}</strong> products
          </span>
          {search && (
            <button onClick={() => handleSearch('')} style={{ fontSize: 12, color: '#c47e00', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
              Clear search
            </button>
          )}
        </div>

        {/* ── Product Grid ─────────────────────────────────────────────────── */}
        {visible.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ca3af' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🌂</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#14171c', marginBottom: 8 }}>No Products Found</h3>
            <p style={{ fontSize: 14 }}>Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))',
            gap: 20,
          }} className="products-grid">
            {visible.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(p) => setActive(p)}
                onCompareToggle={toggleCompare}
                isCompared={comparedProducts.some((p) => p.id === product.id)}
              />
            ))}
          </div>
        )}

        {/* ── Pagination ───────────────────────────────────────────────────── */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 40, flexWrap: 'wrap' }}>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-ghost"
              style={{ opacity: page === 1 ? 0.4 : 1, padding: '8px 14px', fontSize: 13 }}
            >
              ← Prev
            </button>
            {/* Show at most 5 page numbers around current page */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(n => n === 1 || n === totalPages || Math.abs(n - page) <= 2)
              .reduce<(number | 'ellipsis')[]>((acc, n, i, arr) => {
                if (i > 0 && (n as number) - (arr[i-1] as number) > 1) acc.push('ellipsis');
                acc.push(n); return acc;
              }, [])
              .map((n, i) => n === 'ellipsis'
                ? <span key={`e${i}`} style={{ color: '#9ca3af', fontSize: 13, padding: '0 4px' }}>…</span>
                : <button
                    key={n}
                    onClick={() => setPage(n as number)}
                    style={{
                      width: 36, height: 36,
                      borderRadius: 10,
                      border: n === page ? 'none' : '1.5px solid #e5e7eb',
                      background: n === page ? '#FAB12F' : '#fff',
                      color: n === page ? '#14171c' : '#4b5563',
                      fontWeight: 700, fontSize: 13, cursor: 'pointer',
                      boxShadow: n === page ? '0 4px 12px rgba(250,177,47,0.3)' : 'none',
                      transition: 'all 0.2s', flexShrink: 0,
                    }}
                  >
                    {n}
                  </button>
              )}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn-ghost"
              style={{ opacity: page === totalPages ? 0.4 : 1, padding: '8px 14px', fontSize: 13 }}
            >
              Next →
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <ProductModal product={active} onClose={() => setActive(null)} />

      {/* Footer */}
      <Footer onNavigate={onNavigate} />

      {/* Mobile grid override */}
      <style>{`
        @media (max-width: 640px) {
          .products-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
        }
      `}</style>
    </div>
  );
};

