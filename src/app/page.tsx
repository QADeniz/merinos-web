'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Truck, ShieldCheck, Star, Phone, Search, X,
  SlidersHorizontal, ChevronDown, MessageCircle, ArrowRight,
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import ReviewsSection from '@/components/ReviewsSection';
import HeroSlider from '@/components/HeroSlider';
import { Product } from '@/types';
import { CATEGORIES, sampleProducts } from '@/lib/sample-products';

/* ── Sort ── */
const SORT_OPTIONS = [
  { value: 'newest',     label: 'Najnoviji'   },
  { value: 'price-asc',  label: 'Cijena ↑'    },
  { value: 'price-desc', label: 'Cijena ↓'    },
  { value: 'featured',   label: 'Istaknuti'   },
];

/* ── Benefits strip (Stepevi / Ruggable pattern) ── */
const BENEFITS = [
  { icon: Truck,        title: 'Dostava na adresu',       sub: 'Cijela Bosna i Hercegovina'    },
  { icon: ShieldCheck,  title: 'Plaćanje pouzećem',        sub: 'Platite kad preuzimate'        },
  { icon: Star,         title: 'Veliki izbor',             sub: 'Asude, klasični, moderni tepisi' },
  { icon: MessageCircle,title: 'Brza komunikacija',        sub: 'WhatsApp · Viber · Telefon'    },
];

/* ── Category gradient tiles ── */
const CATEGORY_TILES = [
  { value: 'asude',       label: 'Asude',       gradient: 'from-[#7C5C3E] to-[#A8825C]' },
  { value: 'klasicni',    label: 'Klasični',     gradient: 'from-[#3E3556] to-[#605080]' },
  { value: 'moderni',     label: 'Moderni',      gradient: 'from-[#2E4A5C] to-[#4C7080]' },
  { value: 'stazaci',     label: 'Stazači',      gradient: 'from-[#3D5C3A] to-[#5C8055]' },
  { value: 'djeciji',     label: 'Dječiji',      gradient: 'from-[#8C3E3E] to-[#C06060]' },
  { value: 'kupatilski',  label: 'Kupatilski',   gradient: 'from-[#2E4A6A] to-[#4A7090]' },
];

export default function HomePage() {
  const [products, setProducts]             = useState<Product[]>([]);
  const [loading, setLoading]               = useState(true);
  const [search, setSearch]                 = useState('');
  const [category, setCategory]             = useState('sve');
  const [sortBy, setSortBy]                 = useState('newest');
  const [minPrice, setMinPrice]             = useState('');
  const [maxPrice, setMaxPrice]             = useState('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data: Product[] = await res.json();
          setProducts(data.length > 0 ? data : sampleProducts);
        } else {
          setProducts(sampleProducts);
        }
      } catch {
        setProducts(sampleProducts);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];
    if (category !== 'sve') result = result.filter((p) => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || (p.description ?? '').toLowerCase().includes(q),
      );
    }
    if (minPrice) result = result.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) result = result.filter((p) => p.price <= Number(maxPrice));
    switch (sortBy) {
      case 'price-asc':  return [...result].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...result].sort((a, b) => b.price - a.price);
      case 'featured':   return [...result].sort((a, b) => Number(b.featured) - Number(a.featured));
      default:           return [...result].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
    }
  }, [products, category, search, minPrice, maxPrice, sortBy]);

  const hasFilters = category !== 'sve' || !!search || !!minPrice || !!maxPrice;

  function clearFilters() {
    setCategory('sve');
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
  }

  return (
    <div>
      {/* ── Hero Slider ── */}
      <HeroSlider />

      {/* ── Benefits pillars (Stepevi / Ruggable pattern) ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {BENEFITS.map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F8F7F4] flex items-center justify-center shrink-0">
                  <Icon className="w-[18px] h-[18px] text-[#cc0000]" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-gray-900 leading-tight">{title}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category tiles (Carpient / Ruggable pattern) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-2">
        <div className="flex items-end justify-between mb-5">
          <div>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.12em] mb-1">
              Kolekcija
            </p>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Kategorije tepiha</h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-gray-700 transition-colors"
          >
            Sve kategorije <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {CATEGORY_TILES.map((tile) => (
            <Link
              key={tile.value}
              href={`/?category=${tile.value}#shop`}
              onClick={() => setCategory(tile.value)}
              className="group relative overflow-hidden rounded-2xl cursor-pointer h-28 md:h-32"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${tile.gradient}`} />
              {/* subtle texture overlay */}
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}
              />
              <div className="absolute inset-0 p-3.5 flex flex-col justify-end">
                <p className="text-[10px] text-white/60 uppercase tracking-widest font-medium leading-none mb-1">
                  tepisi
                </p>
                <p className="text-sm font-bold text-white leading-tight">{tile.label}</p>
              </div>
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300" />
            </Link>
          ))}
        </div>
      </section>

      {/* ── Shop section ── */}
      <div id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12">

        {/* Section heading */}
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.12em] mb-1">
              {loading ? '' : `${products.length} tepiha`}
            </p>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Naša kolekcija</h2>
          </div>
        </div>

        {/* Search + Sort + Mobile filter toggle */}
        <div className="flex flex-wrap gap-2.5 mb-6 items-center">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Pretraži tepise..."
              className="w-full bg-white pl-9 pr-9 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#cc0000] transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-gray-200 rounded-xl pl-3 pr-8 py-2.5 text-sm focus:outline-none focus:border-[#cc0000] cursor-pointer transition-colors"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>

          <button
            onClick={() => setShowMobileFilters((s) => !s)}
            className={`md:hidden flex items-center gap-1.5 border rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              showMobileFilters
                ? 'border-[#cc0000] text-[#cc0000] bg-red-50'
                : 'border-gray-200 bg-white text-gray-600'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filteri
            {hasFilters && <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000]" />}
          </button>
        </div>

        <div className="flex gap-6">
          {/* ── Sidebar ── */}
          <aside className={`shrink-0 w-52 ${showMobileFilters ? 'block' : 'hidden'} md:block`}>
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden sticky top-[105px]">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-sm text-gray-900 tracking-tight">Filteri</span>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-[#cc0000] hover:underline flex items-center gap-1 font-medium"
                  >
                    <X className="w-3 h-3" /> Poništi
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="p-4 border-b border-gray-50">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2.5">
                  Kategorija
                </p>
                <div className="space-y-0.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setCategory(cat.value)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg text-sm transition-all ${
                        category === cat.value
                          ? 'bg-[#cc0000] text-white font-semibold'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="p-4">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2.5">
                  Cijena (KM)
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Od"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm bg-white focus:outline-none focus:border-[#cc0000] transition-colors"
                  />
                  <span className="text-gray-300 text-xs shrink-0">—</span>
                  <input
                    type="number"
                    placeholder="Do"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm bg-white focus:outline-none focus:border-[#cc0000] transition-colors"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* ── Product grid ── */}
          <div className="flex-1 min-w-0">
            {/* Mobile category chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4 md:hidden scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    category === cat.value
                      ? 'bg-[#cc0000] text-white'
                      : 'bg-white border border-gray-200 text-gray-600'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <p className="text-sm text-gray-400 mb-4">
              {loading ? 'Učitavanje...' : `${filtered.length} ${filtered.length === 1 ? 'proizvod' : 'proizvoda'}`}
            </p>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden bg-white border border-gray-100 animate-pulse">
                    <div className="aspect-[3/4] bg-gray-100" />
                    <div className="p-3 space-y-2">
                      <div className="h-3 bg-gray-100 rounded w-3/4" />
                      <div className="h-5 bg-gray-100 rounded w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="font-medium">Nema pronađenih tepiha</p>
                <p className="text-sm mt-1">Pokušajte s drugačijim filterima</p>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="mt-3 text-[#cc0000] text-sm hover:underline font-medium"
                  >
                    Poništi filtere
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ReviewsSection />

      {/* ── Contact CTA ── */}
      <section className="bg-[#1C1A18] text-white py-14 text-center">
        <div className="max-w-xl mx-auto px-4">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-[0.15em] mb-3">Kontakt</p>
          <h2 className="text-2xl font-bold mb-2 tracking-tight">Imate pitanje?</h2>
          <p className="text-white/50 text-sm mb-7 leading-relaxed">
            Odgovaramo brzo putem WhatsAppa, Vibera ili telefona.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://wa.me/38762758310"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb859] text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
            >
              WhatsApp
            </a>
            <a
              href="viber://chat?number=%2B38762758310"
              className="inline-flex items-center gap-2 bg-[#7360f2] hover:bg-[#5d4fd0] text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
            >
              Viber
            </a>
            <a
              href="tel:+38762758310"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
            >
              <Phone className="w-4 h-4" /> Pozovi
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
