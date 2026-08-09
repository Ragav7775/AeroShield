import type { Product, ProductCategory } from './types';
import umbrellaData from './umbrellas.json';
import tarpaulinData from './tarpaulins.json';
import raincoatData from './raincoats.json';
import bagCoverData from './bagCovers.json';

export * from './types';

export const umbrellaProducts: Product[] = umbrellaData as Product[];
export const tarpaulinProducts: Product[] = tarpaulinData as Product[];
export const raincoatProducts: Product[] = raincoatData as Product[];
export const bagCoverProducts: Product[] = bagCoverData as Product[];

const STORAGE_KEY = 'aeroshield_products_v1';

export const initialProducts: Product[] = [
  ...umbrellaProducts,
  ...tarpaulinProducts,
  ...raincoatProducts,
  ...bagCoverProducts,
];

export function getProducts(): Product[] {
  if (typeof window === 'undefined') return initialProducts;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error('Failed to parse products from storage', e);
  }
  return initialProducts;
}

export function getProductsByCategory(category: ProductCategory | 'all'): Product[] {
  const products = getProducts();
  if (category === 'all') return products;
  return products.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function saveProducts(products: Product[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (e) {
    console.error('Failed to save products', e);
  }
}

export function addProduct(p: Product): Product[] {
  const products = getProducts();
  const updated = [p, ...products];
  saveProducts(updated);
  return updated;
}

export function updateProduct(p: Product): Product[] {
  const updated = getProducts().map((x) => (x.id === p.id ? p : x));
  saveProducts(updated);
  return updated;
}

export function deleteProduct(id: string): Product[] {
  const updated = getProducts().filter((p) => p.id !== id);
  saveProducts(updated);
  return updated;
}

export function resetProductsToDefaults(): Product[] {
  saveProducts(initialProducts);
  return initialProducts;
}

/* ── Async API helpers syncing with Vite backend middleware ──────────────── */
const getAdminPasswordHeader = (override?: string): Record<string, string> => {
  const pass = override || sessionStorage.getItem('adminPassword') || import.meta.env.VITE_ADMIN_PASSWORD || 'password123';
  return { 'x-admin-password': pass };
};

export async function fetchProductsApi(): Promise<Product[]> {
  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        saveProducts(data);
        return data;
      }
    }
  } catch (e) {
    console.warn('API fetch failed, falling back to local cache', e);
  }
  return getProducts();
}

export async function addProductApi(p: Product, adminPassword?: string): Promise<Product[]> {
  try {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAdminPasswordHeader(adminPassword),
      },
      body: JSON.stringify(p),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || 'Failed to add product');
    }
  } catch (e) {
    console.warn('API add failed, saving locally', e);
  }
  return addProduct(p);
}

export async function updateProductApi(p: Product, adminPassword?: string): Promise<Product[]> {
  try {
    const res = await fetch(`/api/products/${encodeURIComponent(p.id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAdminPasswordHeader(adminPassword),
      },
      body: JSON.stringify(p),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || 'Failed to update product');
    }
  } catch (e) {
    console.warn('API update failed, updating locally', e);
  }
  return updateProduct(p);
}

export async function deleteProductApi(id: string, adminPassword?: string): Promise<Product[]> {
  try {
    const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: getAdminPasswordHeader(adminPassword),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || 'Failed to delete product');
    }
  } catch (e) {
    console.warn('API delete failed, deleting locally', e);
  }
  return deleteProduct(id);
}

export async function uploadImageApi(file: File, adminPassword?: string): Promise<string> {
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAdminPasswordHeader(adminPassword),
    },
    body: JSON.stringify({
      filename: file.name,
      fileData: base64,
    }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || 'Failed to upload image');
  }

  const data = await res.json();
  return data.image_url;
}

