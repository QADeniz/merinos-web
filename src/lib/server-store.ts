import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { Product } from '@/types';
import { sampleProducts } from './sample-products';

const dataDir = path.join(process.cwd(), 'data');
const dataFile = path.join(dataDir, 'products.json');

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
  return (
    /^https?:\/\//.test(url) &&
    !url.includes('your_supabase_url_here') &&
    !!anon &&
    !anon.includes('your_supabase_anon_key_here') &&
    !!service &&
    !service.includes('your_service_role_key_here')
  );
}

async function ensureDataFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, JSON.stringify(sampleProducts, null, 2), 'utf8');
  }
}

export async function getLocalProducts(): Promise<Product[]> {
  await ensureDataFile();
  const raw = await fs.readFile(dataFile, 'utf8');
  return JSON.parse(raw) as Product[];
}

async function writeLocalProducts(products: Product[]) {
  await ensureDataFile();
  await fs.writeFile(dataFile, JSON.stringify(products, null, 2), 'utf8');
}

export async function addLocalProduct(
  input: Omit<Product, 'id' | 'created_at'>
): Promise<Product> {
  const products = await getLocalProducts();
  const product: Product = {
    ...input,
    id: randomUUID(),
    created_at: new Date().toISOString(),
  };
  products.unshift(product);
  await writeLocalProducts(products);
  return product;
}

export async function updateLocalProduct(
  id: string,
  patch: Partial<Product>
): Promise<Product | null> {
  const products = await getLocalProducts();
  const idx = products.findIndex((p) => p.id === id || p.slug === id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...patch };
  await writeLocalProducts(products);
  return products[idx];
}

export async function deleteLocalProduct(id: string): Promise<boolean> {
  const products = await getLocalProducts();
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  await writeLocalProducts(next);
  return true;
}
