import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Search, Edit3, Trash2, LogOut,
  RefreshCw, LayoutGrid, CheckCircle2
} from 'lucide-react';
import type { Product, ProductCategory } from '../data/products/types';
import {
  fetchProductsApi,
  addProductApi,
  updateProductApi,
  deleteProductApi,
} from '../data/products';
import { ProductFormModal } from '../components/ProductFormModal';
import { ToastContainer, type ToastMessage } from '../components/Toast';
import './DashboardPage.css';

const CATEGORIES: { id: ProductCategory | 'all'; label: string; emoji: string }[] = [
  { id: 'all', label: 'All Products', emoji: '⚡' },
  { id: 'umbrellas', label: 'Umbrellas', emoji: '☂️' },
  { id: 'tarpaulins', label: 'Tarpaulins', emoji: '🏗️' },
  { id: 'raincoats', label: 'Raincoats', emoji: '🧥' },
  { id: 'bagCovers', label: 'Bag Covers', emoji: '🎒' },
];

export const DashboardPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const navigate = useNavigate();

  const loadProducts = async () => {
    setLoading(true);
    const data = await fetchProductsApi();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const newToast: ToastMessage = {
      id: Date.now().toString() + Math.random().toString().slice(2, 6),
      type,
      message,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminVerified');
    sessionStorage.removeItem('adminPassword');
    navigate('/verification', { replace: true });
  };

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (productData: Product) => {
    if (editingProduct) {
      const updated = await updateProductApi(productData);
      setProducts(updated);
      addToast('Product successfully updated!', 'success');
    } else {
      const updated = await addProductApi(productData);
      setProducts(updated);
      addToast('Product successfully added!', 'success');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const updated = await deleteProductApi(id);
    setProducts(updated);
    setDeleteConfirmId(null);
    addToast('Product successfully deleted!', 'success');
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        (p.color && p.color.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  return (
    <div className="dashboard-page-root">
      <div className="dashboard-container">
        {/* Header Bar */}
        <div className="dashboard-header">
          <div>
            <div className="dashboard-badge-wrap">
              <span className="badge-gold">Admin Console</span>
              <span className="live-status-pill">
                <CheckCircle2 size={12} color="#059669" /> JSON Persistence Active
              </span>
            </div>
            <h1 className="heading-luxury dashboard-title">Product Catalog Dashboard</h1>
            <p className="dashboard-sub">
              Manage product listings, update prices, upload images, and edit JSON data.
            </p>
          </div>

          <div className="dashboard-header-actions">
            <button className="btn-gold" onClick={handleOpenAddModal}>
              <Plus size={16} /> Add Product
            </button>
            <button className="btn-ghost logout-btn" onClick={handleLogout} title="Sign Out">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>



        {/* Controls: Search & Category Filter Tabs */}
        <div className="dashboard-controls glass-panel">
          {/* Category Tabs */}
          <div className="category-tabs-scroll">
            <div className="category-tabs">
              {CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    className={`cat-tab-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.label}</span>
                    <span className="cat-badge">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search bar */}
          <div className="dashboard-search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              className="input-luxury search-input"
              placeholder="Search products by name, ID, brand, or color..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Product Count & Refresh */}
        <div className="dashboard-meta-bar">
          <span className="showing-count-text">
            Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> products
          </span>
          <button className="refresh-btn" onClick={loadProducts} title="Reload from JSON">
            <RefreshCw size={14} className={loading ? 'spin' : ''} /> Reload JSON
          </button>
        </div>

        {/* Products Grid / Cards */}
        {loading ? (
          <div className="dashboard-loading-box glass-panel">
            <RefreshCw size={32} className="spin" color="#FAB12F" />
            <p>Loading products from JSON files...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="dashboard-empty-box glass-panel">
            <LayoutGrid size={40} color="#9ca3af" />
            <h3>No products found</h3>
            <p>No product matches your category filter or search query.</p>
            <button className="btn-gold" style={{ marginTop: 12 }} onClick={handleOpenAddModal}>
              <Plus size={16} /> Add First Product
            </button>
          </div>
        ) : (
          <div className="dashboard-product-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="dash-product-card glass-panel">
                <div className="dash-card-image-wrap">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x300?text=No+Image';
                    }}
                  />
                  <span className="dash-cat-tag">{product.category}</span>
                  {product.discount && <span className="dash-disc-badge">{product.discount}</span>}
                </div>

                <div className="dash-card-body">
                  <div className="dash-card-id">{product.id}</div>
                  <h3 className="dash-card-title" title={product.name}>
                    {product.name}
                  </h3>

                  <div className="dash-card-prices">
                    <span className="dash-price-disc">{product.discounted_price || product.price}</span>
                    {product.price && product.price !== product.discounted_price && (
                      <span className="dash-price-orig">{product.price}</span>
                    )}
                  </div>

                  <div className="dash-card-details">
                    {product.brand && <span>Brand: <strong>{product.brand}</strong></span>}
                    {product.color && <span>Color: <strong>{product.color}</strong></span>}
                  </div>
                </div>

                <div className="dash-card-actions">
                  <button
                    className="dash-action-btn edit"
                    onClick={() => handleOpenEditModal(product)}
                    title="Edit Product"
                  >
                    <Edit3 size={15} /> Edit
                  </button>
                  <button
                    className="dash-action-btn delete"
                    onClick={() => setDeleteConfirmId(product.id)}
                    title="Delete Product"
                  >
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        productToEdit={editingProduct}
        defaultCategory={selectedCategory === 'all' ? 'umbrellas' : selectedCategory}
      />

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="modal-backdrop" onClick={() => setDeleteConfirmId(null)}>
          <div className="modal-content glass-panel delete-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="delete-modal-icon">
              <Trash2 size={32} color="#dc2626" />
            </div>
            <h2>Confirm Deletion</h2>
            <p>
              Are you sure you want to delete product <strong>"{deleteConfirmId}"</strong>?
              This operation will permanently update the JSON file.
            </p>
            <div className="modal-actions" style={{ justifyContent: 'center' }}>
              <button className="btn-ghost" onClick={() => setDeleteConfirmId(null)}>
                Cancel
              </button>
              <button className="btn-gold btn-delete-danger" onClick={() => handleDeleteProduct(deleteConfirmId)}>
                Yes, Delete Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};
