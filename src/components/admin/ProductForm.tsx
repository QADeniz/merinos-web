'use client';

import { useState, useRef } from 'react';
import { X, Upload, Trash2, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Product } from '@/types';
import { CATEGORIES } from '@/lib/sample-products';
import { slugify } from '@/lib/utils';
import { getStoredAdminPassword } from '@/lib/admin-auth-client';

interface Props {
  product: Product | null;
  onSaved: (product: Product) => void;
  onClose: () => void;
}

export default function ProductForm({ product, onSaved, onClose }: Props) {
  const [form, setForm] = useState({
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product?.price?.toString() ?? '',
    width: product?.width?.toString() ?? '',
    length: product?.length?.toString() ?? '',
    material: product?.material ?? '',
    category: product?.category ?? 'asude',
    origin: product?.origin ?? '',
    in_stock: product?.in_stock ?? true,
    featured: product?.featured ?? false,
    images: product?.images ?? [] as string[],
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  function set(field: string, value: unknown) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function uploadImage(file: File) {
    setUploading(true);
    const pwd = getStoredAdminPassword() ?? '';
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'x-admin-password': pwd },
      body: fd,
    });
    if (res.ok) {
      const { url } = await res.json();
      set('images', [...form.images, url]);
    }
    setUploading(false);
  }

  function removeImage(idx: number) {
    set('images', form.images.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) {
      setError('Naziv, cijena i kategorija su obavezni');
      return;
    }
    setSaving(true);
    const pwd = getStoredAdminPassword() ?? '';
    const payload = {
      name: form.name,
      slug: slugify(form.name),
      description: form.description,
      price: parseFloat(form.price),
      width: form.width ? parseInt(form.width) : null,
      length: form.length ? parseInt(form.length) : null,
      material: form.material || null,
      category: form.category,
      origin: form.origin || null,
      in_stock: form.in_stock,
      featured: form.featured,
      images: form.images,
    };

    const url = product ? `/api/products/${product.id}` : '/api/products';
    const method = product ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'x-admin-password': pwd },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const saved = await res.json();
      onSaved(saved);
    } else {
      setError('Greška pri čuvanju. Provjeri podatke.');
    }
    setSaving(false);
  }

  const inputClass = 'w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#cc0000] transition-colors';

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-[#cc0000] text-white rounded-t-2xl">
          <h2 className="font-bold text-lg">
            {product ? 'Uredi tepih' : 'Dodaj novi tepih'}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Naziv tepisa *
            </label>
            <input
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              className={inputClass}
              placeholder="npr. Asude tepih — Crveni ornamenti"
            />
          </div>

          {/* Category + Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Kategorija *
              </label>
              <select
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
                className={inputClass}
              >
                {CATEGORIES.filter((c) => c.value !== 'sve').map((cat) => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Cijena (KM) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={(e) => set('price', e.target.value)}
                className={inputClass}
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Širina (cm)
              </label>
              <input
                type="number"
                value={form.width}
                onChange={(e) => set('width', e.target.value)}
                className={inputClass}
                placeholder="npr. 200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Dužina (cm)
              </label>
              <input
                type="number"
                value={form.length}
                onChange={(e) => set('length', e.target.value)}
                className={inputClass}
                placeholder="npr. 300"
              />
            </div>
          </div>

          {/* Material + Origin */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Materijal</label>
              <input
                value={form.material}
                onChange={(e) => set('material', e.target.value)}
                className={inputClass}
                placeholder="npr. Vuna, Poliester..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Porijeklo</label>
              <input
                value={form.origin}
                onChange={(e) => set('origin', e.target.value)}
                className={inputClass}
                placeholder="npr. Turska, Belgija..."
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Opis</label>
            <textarea
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              className={`${inputClass} min-h-[80px] resize-none`}
              placeholder="Kratki opis tepisa..."
            />
          </div>

          {/* Checkboxes */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.in_stock}
                onChange={(e) => set('in_stock', e.target.checked)}
                className="w-4 h-4 accent-[#cc0000]"
              />
              <span className="text-sm font-medium text-gray-700">Na stanju</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => set('featured', e.target.checked)}
                className="w-4 h-4 accent-[#cc0000]"
              />
              <span className="text-sm font-medium text-gray-700">Istaknuto na naslovnici</span>
            </label>
          </div>

          {/* Images */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Slike</label>
            <div className="flex flex-wrap gap-3 mb-3">
              {form.images.map((url, idx) => (
                <div key={idx} className="relative w-20 h-20 rounded-xl overflow-hidden group">
                  <Image src={url} alt="" fill className="object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                  >
                    <Trash2 className="w-4 h-4 text-white" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-[#cc0000] hover:text-[#cc0000] transition-colors disabled:opacity-50"
              >
                {uploading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    <span className="text-xs mt-1">Dodaj</span>
                  </>
                )}
              </button>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) uploadImage(file);
                e.target.value = '';
              }}
            />
            <p className="text-xs text-gray-400">JPG, PNG, WebP — max 5MB</p>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Otkaži
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-[#cc0000] hover:bg-[#a80000] disabled:bg-gray-300 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {saving ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Čuvam...</>
              ) : (
                product ? 'Sačuvaj izmjene' : 'Dodaj tepih'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
