'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Power, LogOut, Package, MonitorPlay } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import ProductForm from '@/components/admin/ProductForm';
import {
  clearStoredAdminPassword,
  getStoredAdminPassword,
} from '@/lib/admin-auth-client';

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [password, setPassword] = useState('');

  useEffect(() => {
    const pwd = getStoredAdminPassword();
    if (!pwd) { router.push('/admin'); return; }
    setPassword(pwd);
    loadProducts(pwd);
  }, [router]);

  async function loadProducts(pwd: string) {
    setLoading(true);
    const res = await fetch('/api/products');
    if (res.ok) setProducts(await res.json());
    setLoading(false);
  }

  async function toggleStock(product: Product) {
    const pwd = getStoredAdminPassword() ?? '';
    await fetch(`/api/products/${product.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': pwd },
      body: JSON.stringify({ in_stock: !product.in_stock }),
    });
    setProducts((prev) =>
      prev.map((p) => p.id === product.id ? { ...p, in_stock: !p.in_stock } : p)
    );
  }

  async function deleteProduct(id: string) {
    if (!confirm('Da li ste sigurni da želite obrisati ovaj tepih?')) return;
    const pwd = getStoredAdminPassword() ?? '';
    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': pwd },
    });
    if (res.ok) setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  function handleSaved(product: Product) {
    if (editing) {
      setProducts((prev) => prev.map((p) => p.id === product.id ? product : p));
    } else {
      setProducts((prev) => [product, ...prev]);
    }
    setShowForm(false);
    setEditing(null);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#cc0000] border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-[#cc0000] text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Package className="w-6 h-6" />
            <h1 className="font-bold text-lg">Admin — Merinos Tepisi</h1>
          </div>
          <Link
            href="/admin/hero"
            className="flex items-center gap-2 text-sm hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
          >
            <MonitorPlay className="w-4 h-4" />
            Hero slajdovi
          </Link>
          <button
            onClick={() => { clearStoredAdminPassword(); router.push('/admin'); }}
            className="flex items-center gap-2 text-sm hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Odjava
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-900">Upravljanje tepišima</h2>
            <p className="text-gray-500 text-sm mt-1">{products.length} tepisa u bazi</p>
          </div>
          <button
            onClick={() => { setEditing(null); setShowForm(true); }}
            className="flex items-center gap-2 bg-[#cc0000] hover:bg-[#a80000] text-white font-bold px-5 py-2.5 rounded-xl transition-colors"
          >
            <Plus className="w-4 h-4" />
            Dodaj tepih
          </button>
        </div>

        {/* Products table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {products.length === 0 ? (
            <div className="p-12 text-center text-gray-400">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">Nema tepisa</p>
              <p className="text-sm mt-1">Kliknite "Dodaj tepih" da dodate prvi tepih</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50 text-sm text-gray-500 font-medium">
                    <th className="text-left px-4 py-3">Tepih</th>
                    <th className="text-left px-4 py-3">Kategorija</th>
                    <th className="text-left px-4 py-3">Dimenzije</th>
                    <th className="text-right px-4 py-3">Cijena</th>
                    <th className="text-center px-4 py-3">Status</th>
                    <th className="text-right px-4 py-3">Akcije</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                            {product.images[0] ? (
                              <Image
                                src={product.images[0]}
                                alt={product.name}
                                width={48}
                                height={48}
                                className="object-cover w-full h-full"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">
                                Slika
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                            {product.featured && (
                              <span className="text-xs text-[#cc0000] font-medium">★ Istaknuto</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 capitalize">{product.category}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {product.width && product.length
                          ? `${product.width}×${product.length}cm`
                          : '—'}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-[#cc0000]">
                        {formatPrice(product.price)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => toggleStock(product)}
                          className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full transition-colors ${
                            product.in_stock
                              ? 'bg-green-100 text-green-700 hover:bg-green-200'
                              : 'bg-red-100 text-red-600 hover:bg-red-200'
                          }`}
                        >
                          <Power className="w-3 h-3" />
                          {product.in_stock ? 'Na stanju' : 'Nedostupno'}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => { setEditing(product); setShowForm(true); }}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editing}
          onSaved={handleSaved}
          onClose={() => { setShowForm(false); setEditing(null); }}
        />
      )}
    </div>
  );
}
