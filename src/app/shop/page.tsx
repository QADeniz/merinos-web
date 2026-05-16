'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { Product } from '@/types';
import { CATEGORIES, sampleProducts } from '@/lib/sample-products';
import ProductCard from '@/components/ProductCard';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const category = searchParams.get('category') ?? 'sve';
  const search = searchParams.get('search') ?? '';
  const minPrice = Number(searchParams.get('min') ?? 0);
  const maxPrice = Number(searchParams.get('max') ?? 9999);

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/shop?${params.toString()}`);
  }

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (category !== 'sve') params.set('category', category);
        if (search) params.set('search', search);
        const res = await fetch(`/api/products?${params.toString()}`);
        if (res.ok) {
          const data: Product[] = await res.json();
          let filtered = data.length > 0 ? data : sampleProducts;
          if (category !== 'sve') filtered = filtered.filter((p) => p.category === category);
          if (search) filtered = filtered.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
          if (maxPrice < 9999) filtered = filtered.filter((p) => p.price <= maxPrice);
          if (minPrice > 0) filtered = filtered.filter((p) => p.price >= minPrice);
          setProducts(filtered);
        } else {
          setProducts(sampleProducts);
        }
      } catch {
        let filtered = sampleProducts;
        if (category !== 'sve') filtered = filtered.filter((p) => p.category === category);
        if (search) filtered = filtered.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
        setProducts(filtered);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [category, search, minPrice, maxPrice]);

  const activeCategory = CATEGORIES.find((c) => c.value === category) ?? CATEGORIES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900">{activeCategory.label}</h1>
          <p className="text-gray-500 text-sm mt-1">{products.length} proizvoda</p>
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 text-sm font-medium hover:border-[#cc0000] hover:text-[#cc0000] transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filteri
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Pretraži tepise..."
          defaultValue={search}
          onChange={(e) => setParam('search', e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#cc0000] text-sm"
        />
        {search && (
          <button
            onClick={() => setParam('search', '')}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`w-60 shrink-0 ${showFilters ? 'block' : 'hidden'} md:block`}>
          <div className="bg-white border border-gray-100 rounded-2xl p-5 sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4">Kategorija</h3>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setParam('category', cat.value === 'sve' ? '' : cat.value)}
                  className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    category === cat.value
                      ? 'bg-[#cc0000] text-white font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-[#cc0000]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="border-t mt-5 pt-5">
              <h3 className="font-bold text-gray-900 mb-4">Cijena</h3>
              <div className="flex gap-2 items-center">
                <input
                  type="number"
                  placeholder="Od"
                  defaultValue={minPrice || ''}
                  onBlur={(e) => setParam('min', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-[#cc0000]"
                />
                <span className="text-gray-400">—</span>
                <input
                  type="number"
                  placeholder="Do"
                  defaultValue={maxPrice < 9999 ? maxPrice : ''}
                  onBlur={(e) => setParam('max', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-[#cc0000]"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1 text-right">KM</p>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Category pills (mobile) */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4 md:hidden scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setParam('category', cat.value === 'sve' ? '' : cat.value)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  category === cat.value
                    ? 'bg-[#cc0000] text-white'
                    : 'bg-white border border-gray-200 text-gray-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse">
                  <div className="aspect-[4/3] bg-gray-200" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-6 bg-gray-200 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg font-medium">Nema pronađenih tepiha</p>
              <p className="text-sm mt-2">Pokušajte s drugom pretragom ili kategorijom</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}
