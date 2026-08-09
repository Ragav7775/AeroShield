import React, { useState, useEffect } from 'react';
import { X, Upload, Link as LinkIcon, Save, Loader2, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import type { Product, ProductCategory } from '../data/products/types';
import { uploadImageApi } from '../data/products';
import { lockBodyScroll, unlockBodyScroll } from '../utils/scrollLock';
import './ProductFormModal.css';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product) => Promise<void>;
  productToEdit?: Product | null;
  defaultCategory?: ProductCategory;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  productToEdit,
  defaultCategory = 'umbrellas',
}) => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>(defaultCategory);
  const [price, setPrice] = useState('');
  const [discountedPrice, setDiscountedPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [brand, setBrand] = useState('');
  const [color, setColor] = useState('');

  const [imageMode, setImageMode] = useState<'url' | 'upload'>('url');
  const [imageUrl, setImageUrl] = useState('');
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [previewBlobUrl, setPreviewBlobUrl] = useState<string | null>(null);
  const [existingUploadedName, setExistingUploadedName] = useState<string | null>(null);
  const [isLocalImage, setIsLocalImage] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const originalProductRef = React.useRef<Product | null>(null);

  // Lock background body scroll and Lenis when modal is open
  useEffect(() => {
    if (!isOpen) return;
    lockBodyScroll();
    return () => {
      unlockBodyScroll();
    };
  }, [isOpen]);

  // Reset/Initialize state when modal opens or productToEdit changes
  useEffect(() => {
    if (!isOpen) return;

    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl);
      setPreviewBlobUrl(null);
    }
    setPendingFile(null);

    if (productToEdit) {
      originalProductRef.current = productToEdit;
      setId(productToEdit.id);
      setName(productToEdit.name);
      setCategory(productToEdit.category);
      setPrice(productToEdit.price || '');
      setDiscountedPrice(productToEdit.discounted_price || '');
      setDiscount(productToEdit.discount || '');
      setBrand(productToEdit.brand || '');
      setColor(productToEdit.color || '');

      const currentImg = productToEdit.image_url || '';
      setImageUrl(currentImg);

      const isLocal = currentImg.startsWith('/data/') || currentImg.startsWith('data/') || currentImg.includes('/uploads/');
      setIsLocalImage(isLocal);

      if (isLocal) {
        setImageMode('upload');
        const fname = currentImg.split('/').pop() || 'uploaded_image.png';
        setExistingUploadedName(fname);
      } else {
        setImageMode('url');
        setExistingUploadedName(null);
      }
    } else {
      originalProductRef.current = null;
      const generatedId = `${category}-${Date.now().toString().slice(-6)}`;
      setId(generatedId);
      setName('');
      setCategory(defaultCategory);
      setPrice('');
      setDiscountedPrice('');
      setDiscount('');
      setBrand('');
      setColor('');
      setImageUrl('');
      setExistingUploadedName(null);
      setIsLocalImage(false);
      setImageMode('url');
    }
    setUploadError(null);
  }, [productToEdit, isOpen, defaultCategory]);

  const handleCategoryChange = (newCat: ProductCategory) => {
    setCategory(newCat);
    if (!productToEdit) {
      setId(`${newCat}-${Date.now().toString().slice(-6)}`);
    }
  };

  const handleSwitchMode = (targetMode: 'url' | 'upload') => {
    if (targetMode === 'url' && (isLocalImage || pendingFile)) {
      setUploadError('Please remove the active uploaded image using the trash icon before switching to Image URL mode.');
      return;
    }
    setUploadError(null);
    setImageMode(targetMode);
  };

  // Requirement E: File selection in browser (DEFERRED UPLOAD - NO SERVER UPLOAD YET!)
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    setPendingFile(file);
    setPreviewBlobUrl(objectUrl);
    setImageMode('upload');
    setUploadError(null);
    e.target.value = ''; // Reset file input so user can re-select if needed
  };

  const handleRemoveImage = () => {
    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl);
      setPreviewBlobUrl(null);
    }
    setPendingFile(null);
    setImageUrl('');
    setExistingUploadedName(null);
    setIsLocalImage(false);
    setUploadError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError(null);

    const hasImage = pendingFile || imageUrl.trim() || isLocalImage;
    if (!name.trim() || !hasImage) {
      setUploadError('Product name and a valid image (URL or uploaded file) are required.');
      return;
    }

    // Requirement 14: Track changed fields when editing an existing product
    if (productToEdit && originalProductRef.current) {
      const orig = originalProductRef.current;
      const isNameChanged = name.trim() !== orig.name;
      const isCategoryChanged = category !== orig.category;
      const isPriceChanged = price.trim() !== (orig.price || '');
      const isDiscountedPriceChanged = discountedPrice.trim() !== (orig.discounted_price || '');
      const isDiscountChanged = discount.trim() !== (orig.discount || '');
      const isBrandChanged = brand.trim() !== (orig.brand || '');
      const isColorChanged = color.trim() !== (orig.color || '');

      // Independent image change tracking
      const isImageChanged = pendingFile !== null || imageUrl.trim() !== (orig.image_url || '').trim();

      const isAnyFieldChanged =
        isNameChanged ||
        isCategoryChanged ||
        isPriceChanged ||
        isDiscountedPriceChanged ||
        isDiscountChanged ||
        isBrandChanged ||
        isColorChanged ||
        isImageChanged;

      // Requirement 14.D & F: If NO fields changed, do NOT perform unnecessary update operation!
      if (!isAnyFieldChanged) {
        if (previewBlobUrl) {
          URL.revokeObjectURL(previewBlobUrl);
          setPreviewBlobUrl(null);
        }
        setPendingFile(null);
        onClose();
        return;
      }

      setIsSubmitting(true);
      try {
        let finalImageUrl = orig.image_url;

        // Perform image upload ONLY if image section was actually changed and has pending file
        if (isImageChanged) {
          if (pendingFile) {
            setUploading(true);
            finalImageUrl = await uploadImageApi(pendingFile);
            setUploading(false);
          } else {
            finalImageUrl = imageUrl.trim();
          }
        }

        const finalProduct: Product = {
          id: orig.id,
          name: isNameChanged ? name.trim() : orig.name,
          category: isCategoryChanged ? category : orig.category,
          price: isPriceChanged ? (price.trim() || '₹0') : orig.price,
          discounted_price: isDiscountedPriceChanged ? (discountedPrice.trim() || price.trim() || '₹0') : orig.discounted_price,
          discount: isDiscountChanged ? discount.trim() : orig.discount,
          brand: isBrandChanged ? brand.trim() : orig.brand,
          color: isColorChanged ? color.trim() : orig.color,
          image_url: isImageChanged ? finalImageUrl : orig.image_url,
        };

        await onSave(finalProduct);

        if (previewBlobUrl) {
          URL.revokeObjectURL(previewBlobUrl);
          setPreviewBlobUrl(null);
        }
        setPendingFile(null);
        onClose();
      } catch (err: any) {
        setUploadError(err.message || 'Failed to update product');
      } finally {
        setIsSubmitting(false);
        setUploading(false);
      }
      return;
    }

    // Add Product Mode
    setIsSubmitting(true);
    try {
      let finalImageUrl = imageUrl.trim();

      if (pendingFile) {
        setUploading(true);
        finalImageUrl = await uploadImageApi(pendingFile);
        setUploading(false);
      }

      const finalProduct: Product = {
        id: id.trim() || `${category}-${Date.now()}`,
        name: name.trim(),
        category,
        price: price.trim() || '₹0',
        discounted_price: discountedPrice.trim() || price.trim() || '₹0',
        discount: discount.trim() || '0% off',
        brand: brand.trim(),
        color: color.trim(),
        image_url: finalImageUrl,
      };

      await onSave(finalProduct);

      if (previewBlobUrl) {
        URL.revokeObjectURL(previewBlobUrl);
        setPreviewBlobUrl(null);
      }
      setPendingFile(null);
      onClose();
    } catch (err: any) {
      setUploadError(err.message || 'Failed to save product');
    } finally {
      setIsSubmitting(false);
      setUploading(false);
    }
  };

  const handleCloseModal = () => {
    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl);
      setPreviewBlobUrl(null);
    }
    setPendingFile(null);
    onClose();
  };

  if (!isOpen) return null;

  const currentPreviewSrc = previewBlobUrl || imageUrl;
  const currentFileName = pendingFile ? pendingFile.name : existingUploadedName;
  const activeImagePresent = !!(pendingFile || (isLocalImage && imageUrl));

  return (
    /* Requirement D: Background/Backdrop click MUST NOT close ProductFormModal! */
    <div className="modal-backdrop">
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Fixed Pinned Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="badge-gold">{productToEdit ? 'Edit Product' : 'Add New Product'}</span>
            <h2 className="heading-luxury modal-title">
              {productToEdit ? 'Update Catalog Entry' : 'Create Product Entry'}
            </h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={handleCloseModal} aria-label="Close form">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Form Body with Lenis Prevent */}
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-form-body" data-lenis-prevent="true">
            <div className="form-grid">
              {/* Requirement 5: Product ID is non-editable / disabled permanently */}
              <div className="form-group">
                <label htmlFor="prod-id" className="form-label">
                  Product ID <small style={{ color: '#9ca3af', fontWeight: 400 }}>(Auto-assigned)</small>
                </label>
                <input
                  id="prod-id"
                  type="text"
                  className="input-luxury disabled-input"
                  value={id}
                  disabled={true}
                  readOnly={true}
                  title="Product ID is determined by application logic and cannot be manually modified."
                />
              </div>

              <div className="form-group">
                <label htmlFor="prod-category" className="form-label">Category *</label>
                <select
                  id="prod-category"
                  className="input-luxury select-luxury"
                  value={category}
                  onChange={(e) => handleCategoryChange(e.target.value as ProductCategory)}
                  required
                >
                  <option value="umbrellas">Umbrellas</option>
                  <option value="tarpaulins">Tarpaulins</option>
                  <option value="raincoats">Raincoats</option>
                  <option value="bagCovers">Bag Covers</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="prod-name" className="form-label">Product Name *</label>
              <input
                id="prod-name"
                type="text"
                className="input-luxury"
                placeholder="e.g. Fendo Yardley Small 2 FOLD Auto Open"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-grid triple">
              <div className="form-group">
                <label htmlFor="prod-price" className="form-label">Price (M.R.P.) *</label>
                <input
                  id="prod-price"
                  type="text"
                  className="input-luxury"
                  placeholder="e.g. ₹1,279"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="prod-disc-price" className="form-label">Discounted Price *</label>
                <input
                  id="prod-disc-price"
                  type="text"
                  className="input-luxury"
                  placeholder="e.g. ₹219"
                  value={discountedPrice}
                  onChange={(e) => setDiscountedPrice(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="prod-discount" className="form-label">Discount Tag</label>
                <input
                  id="prod-discount"
                  type="text"
                  className="input-luxury"
                  placeholder="e.g. 82% off"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="prod-brand" className="form-label">Brand</label>
                <input
                  id="prod-brand"
                  type="text"
                  className="input-luxury"
                  placeholder="e.g. Kenneth Cole / Fendo"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="prod-color" className="form-label">Color / Specification</label>
                <input
                  id="prod-color"
                  type="text"
                  className="input-luxury"
                  placeholder="e.g. Blue / Black / Navy"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />
              </div>
            </div>

            {/* Product Image Section */}
            <div className="image-selection-box">
              <div className="image-mode-tabs">
                <span className="form-label" style={{ margin: 0 }}>Product Image Source</span>
                <div className="toggle-tabs">
                  <button
                    type="button"
                    className={`tab-btn ${imageMode === 'url' ? 'active' : ''}`}
                    onClick={() => handleSwitchMode('url')}
                  >
                    <LinkIcon size={14} /> Image URL
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${imageMode === 'upload' ? 'active' : ''}`}
                    onClick={() => handleSwitchMode('upload')}
                  >
                    <Upload size={14} /> Uploaded Image
                  </button>
                </div>
              </div>

              {imageMode === 'upload' ? (
                <div style={{ marginTop: 12 }}>
                  {activeImagePresent ? (
                    /* Display selected/existing image with Trash icon (Requirement E & F) */
                    <div className="uploaded-file-card">
                      <div className="uploaded-file-info">
                        <CheckCircle2 size={20} color="#059669" className="flex-shrink-0" />
                        <div className="uploaded-file-text">
                          <span className="uploaded-file-name">
                            {currentFileName}
                          </span>
                          <small className="uploaded-file-tag">
                            {pendingFile ? 'Selected (Will upload on Save)' : 'Stored in project data folder'}
                          </small>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn-remove-image"
                        onClick={handleRemoveImage}
                        title="Remove image"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : (
                    /* File picker dropzone */
                    <div className="upload-dropzone">
                      <input
                        type="file"
                        id="image-file-input"
                        accept="image/*"
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                      />
                      <label htmlFor="image-file-input" className="upload-label">
                        <div className="upload-status">
                          <Upload size={24} color="#FAB12F" />
                          <span>Select an image file from your device</span>
                          <small className="upload-hint">Upload occurs when product is submitted</small>
                        </div>
                      </label>
                    </div>
                  )}
                </div>
              ) : (
                /* Image URL mode */
                <div className="form-group" style={{ marginTop: 12 }}>
                  <input
                    type="url"
                    className="input-luxury"
                    placeholder="https://example.com/image.jpg"
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setIsLocalImage(false);
                    }}
                    required={imageMode === 'url'}
                  />
                </div>
              )}

              {/* Image Preview */}
              {currentPreviewSrc && (
                <div className="image-preview-wrap">
                  <span className="preview-label">Image Preview:</span>
                  <div className="preview-img-box">
                    <img
                      src={currentPreviewSrc}
                      alt="Preview"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="preview-info">
                      <span className="preview-filename-text">
                        {currentFileName || currentPreviewSrc}
                      </span>
                      {pendingFile ? (
                        <span className="pending-badge">Pending Upload</span>
                      ) : isLocalImage ? (
                        <span className="local-badge">Local Upload</span>
                      ) : null}
                    </div>
                  </div>
                </div>
              )}

              {uploadError && (
                <div className="form-error-msg" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                  <span>{uploadError}</span>
                </div>
              )}
            </div>
          </div>

          {/* Fixed Pinned Actions Footer */}
          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={handleCloseModal} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="btn-gold" disabled={isSubmitting || uploading}>
              {isSubmitting || uploading ? (
                <span>
                  <Loader2 size={16} className="spin" /> {uploading ? 'Uploading Image...' : 'Saving Product...'}
                </span>
              ) : (
                <>
                  <Save size={16} />
                  <span>{productToEdit ? 'Update Product' : 'Add Product'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
