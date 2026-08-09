import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import fs from 'fs'

function getRequestBody(req: any): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk: any) => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

function apiPlugin(): Plugin {
  const rootDir = process.cwd();
  const dataDir = path.join(rootDir, 'data');
  const uploadsDir = path.join(dataDir, 'uploads');
  const productsDir = path.join(rootDir, 'src', 'data', 'products');

  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

  const getCategoryFilePath = (category: string) => {
    const filename = category === 'bagCovers' ? 'bagCovers.json' : `${category}.json`;
    return path.join(productsDir, filename);
  };

  const loadAllProducts = () => {
    const categories = ['umbrellas', 'tarpaulins', 'raincoats', 'bagCovers'];
    let all: any[] = [];
    for (const cat of categories) {
      const fp = getCategoryFilePath(cat);
      if (fs.existsSync(fp)) {
        try {
          const raw = fs.readFileSync(fp, 'utf-8');
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) all = all.concat(parsed);
        } catch (e) {
          console.error(`Error reading ${fp}`, e);
        }
      }
    }
    return all;
  };

  const saveProductToDisk = (product: any, action: 'add' | 'update' | 'delete') => {
    const categories = ['umbrellas', 'tarpaulins', 'raincoats', 'bagCovers'];
    const initialProducts = loadAllProducts();
    const oldProduct = initialProducts.find((p: any) => p.id === product.id);

    // On delete: clean up uploaded image file from disk if local & unused by other products
    if (action === 'delete') {
      try {
        if (oldProduct && oldProduct.image_url) {
          const imgUrl = oldProduct.image_url;
          if (imgUrl.startsWith('/data/') || imgUrl.startsWith('data/')) {
            const relativePath = imgUrl.replace(/^\/?data\//, '').split('?')[0];
            const filePath = path.join(dataDir, relativePath);

            const otherUses = initialProducts.some(
              (p: any) => p.id !== product.id && p.image_url === imgUrl
            );

            if (!otherUses && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
              fs.unlinkSync(filePath);
              console.log(`[apiPlugin] Deleted uploaded image file on delete: ${filePath}`);
            }
          }
        }
      } catch (err) {
        console.error('[apiPlugin] Failed cleaning up product image file on delete:', err);
      }
    }

    const targetCat = categories.includes(product.category) ? product.category : 'umbrellas';

    // Remove from all categories to handle category updates or deletion
    for (const cat of categories) {
      const fp = getCategoryFilePath(cat);
      if (fs.existsSync(fp)) {
        try {
          let list = JSON.parse(fs.readFileSync(fp, 'utf-8') || '[]');
          const filtered = list.filter((p: any) => p.id !== product.id);
          if (cat === targetCat && (action === 'add' || action === 'update')) {
            filtered.unshift(product);
          }
          fs.writeFileSync(fp, JSON.stringify(filtered, null, 2), 'utf-8');
        } catch (e) {
          console.error(`Failed updating ${fp}`, e);
        }
      }
    }

    // On update: if local image was replaced, clean up old local image file if unused
    if (action === 'update' && oldProduct && oldProduct.image_url) {
      try {
        const oldImgUrl = oldProduct.image_url;
        const newImgUrl = product.image_url;

        if (oldImgUrl !== newImgUrl && (oldImgUrl.startsWith('/data/') || oldImgUrl.startsWith('data/'))) {
          const updatedProducts = loadAllProducts();
          const otherUses = updatedProducts.some(
            (p: any) => p.id !== product.id && p.image_url === oldImgUrl
          );

          if (!otherUses) {
            const relativePath = oldImgUrl.replace(/^\/?data\//, '').split('?')[0];
            const filePath = path.join(dataDir, relativePath);

            if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
              fs.unlinkSync(filePath);
              console.log(`[apiPlugin] Replaced image & deleted old image file: ${filePath}`);
            }
          }
        }
      } catch (err) {
        console.error('[apiPlugin] Failed cleaning up old image file on update:', err);
      }
    }
  };

  const setupServer = (server: any) => {
    server.middlewares.use(async (req: any, res: any, next: any) => {
      const url = req.url || '';

      // Serve static /data/* files
      if (url.startsWith('/data/')) {
        const relativePath = url.replace(/^\/data\//, '').split('?')[0];
        const filePath = path.join(dataDir, relativePath);
        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = path.extname(filePath).toLowerCase();
          const mimeTypes: Record<string, string> = {
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png',
            '.gif': 'image/gif',
            '.webp': 'image/webp',
            '.svg': 'image/svg+xml',
          };
          res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
          return fs.createReadStream(filePath).pipe(res);
        }
      }

      // API endpoints
      if (url.startsWith('/api/')) {
        const authHeader = req.headers['x-admin-password'] || req.headers['authorization'];
        const adminPassword = process.env.VITE_ADMIN_PASSWORD || 'password123';
        const isAdmin = authHeader === adminPassword || authHeader === `Bearer ${adminPassword}`;

        // GET /api/products (Public read)
        if (req.method === 'GET' && url.split('?')[0] === '/api/products') {
          res.setHeader('Content-Type', 'application/json');
          const products = loadAllProducts();
          return res.end(JSON.stringify(products));
        }

        // POST /api/products (Admin only)
        if (req.method === 'POST' && url.split('?')[0] === '/api/products') {
          if (!isAdmin) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Unauthorized: Admin access required' }));
          }
          const body = await getRequestBody(req);
          if (!body || !body.id || !body.name) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Invalid product data' }));
          }
          saveProductToDisk(body, 'add');
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ success: true, product: body }));
        }

        // PUT /api/products/:id (Admin only)
        if (req.method === 'PUT' && url.startsWith('/api/products/')) {
          if (!isAdmin) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Unauthorized: Admin access required' }));
          }
          const id = decodeURIComponent(url.replace('/api/products/', '').split('?')[0]);
          const body = await getRequestBody(req);
          body.id = id;
          saveProductToDisk(body, 'update');
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ success: true, product: body }));
        }

        // DELETE /api/products/:id (Admin only)
        if (req.method === 'DELETE' && url.startsWith('/api/products/')) {
          if (!isAdmin) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Unauthorized: Admin access required' }));
          }
          const id = decodeURIComponent(url.replace('/api/products/', '').split('?')[0]);
          saveProductToDisk({ id }, 'delete');
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ success: true, id }));
        }

        // POST /api/upload (Admin only)
        if (req.method === 'POST' && url.split('?')[0] === '/api/upload') {
          if (!isAdmin) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Unauthorized: Admin access required' }));
          }
          const body = await getRequestBody(req);
          if (!body || !body.fileData || !body.filename) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Invalid upload data' }));
          }
          const sanitizeName = body.filename.replace(/[^a-zA-Z0-9._-]/g, '_');
          const uniqueFilename = `${Date.now()}_${sanitizeName}`;
          const targetPath = path.join(uploadsDir, uniqueFilename);

          const base64Data = body.fileData.replace(/^data:image\/\w+;base64,/, '');
          fs.writeFileSync(targetPath, Buffer.from(base64Data, 'base64'));

          const image_url = `/data/uploads/${uniqueFilename}`;
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ success: true, image_url }));
        }
      }

      next();
    });
  };

  return {
    name: 'api-middleware',
    configureServer: setupServer,
    configurePreviewServer: setupServer,
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), apiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname || '.', './src'),
    },
  },
})

