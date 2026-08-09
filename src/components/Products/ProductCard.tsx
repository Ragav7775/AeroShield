import React, { useState } from 'react';
import './ProductCard.css';
import type { Product } from '../../data/products/types';
import { Tag, PlusCircle, CheckCircle2, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (p: Product) => void;
  onCompareToggle?: (p: Product) => void;
  isCompared?: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  umbrellas:  'Umbrella',
  tarpaulins: 'Tarpaulin',
  raincoats:  'Raincoat',
  bagCovers:  'Bag Cover',
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product, onSelect, onCompareToggle, isCompared = false,
}) => {
  const [imgError, setImgError] = useState(false);

  const catLabel = CATEGORY_LABELS[product.category] ?? product.category;

  return (
    <article className="luxury-card product-card" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Image */}
      <div className="product-card-img-wrap">
        {!imgError ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="product-card-img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="product-card-img-placeholder">
            <span style={{ fontSize: 40 }}>🌧️</span>
          </div>
        )}

        {/* Category badge */}
        <span className="product-card-cat-badge">{catLabel}</span>

        {/* Discount badge */}
        {product.discount && (
          <span className="product-card-discount-badge">
            <Tag size={11} />
            {product.discount}
          </span>
        )}

        {/* Compare pill */}
        {onCompareToggle && (
          <button
            className={`product-card-compare-btn ${isCompared ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); onCompareToggle(product); }}
            title={isCompared ? 'Remove from compare' : 'Add to compare'}
          >
            {isCompared ? <CheckCircle2 size={13} /> : <PlusCircle size={13} />}
            {isCompared ? 'Comparing' : 'Compare'}
          </button>
        )}
      </div>

      {/* Body */}
      <div className="product-card-body">
        <h3 className="product-card-name" title={product.name}>{product.name}</h3>

        {(product.brand || product.color) && (
          <p className="product-card-meta">
            {product.brand && <span>{product.brand}</span>}
            {product.brand && product.color && <span className="product-card-sep">·</span>}
            {product.color && <span>{product.color}</span>}
          </p>
        )}

        {/* Price row */}
        <div className="product-card-price-row">
          <span className="product-card-price">{product.discounted_price}</span>
          {product.price && product.price !== product.discounted_price && (
            <span className="product-card-mrp">{product.price}</span>
          )}
        </div>

        {/* View specs */}
        <button
          className="product-card-view-btn"
          onClick={() => onSelect(product)}
        >
          <Eye size={14} />
          View Specifications
        </button>
      </div>
    </article>
  );
};
