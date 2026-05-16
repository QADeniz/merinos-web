'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, ChevronLeft, Check, Ruler, Package, Globe } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { sampleProducts } from '@/lib/sample-products';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/products/${slug}`);
        if (res.ok) {
          setProduct(await res.json());
        } else {
          const found = sampleProducts.find((p) => p.slug === slug || p.id === slug);
          setProduct(found ?? null);
        }
      } catch {
        const found = sampleProducts.find((p) => p.slug === slug || p.id === slug);
        setProduct(found ?? null);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  function handleAdd() {
    if (!product) return;
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-12">
        <div className="aspect-square bg-gray-200 rounded-2xl animate-pulse" />
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4 animate-pulse" />
          <div className="h-4 bg-gray-100 rounded w-1/2 animate-pulse" />
          <div className="h-10 bg-gray-200 rounded w-1/4 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-700 mb-4">Tepih nije pronađen</h1>
        <Link href="/shop" className="text-[#cc0000] hover:underline font-medium">
          ← Nazad na sve tepise
        </Link>
      </div>
    );
  }

  const images = product.images.length > 0 ? product.images : [null];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-[#cc0000] transition-colors">Početna</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#cc0000] transition-colors">Tepisi</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium line-clamp-1">{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div>
          <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-3">
            {images[activeImage] ? (
              <Image
                src={images[activeImage]!}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                Nema slike
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${
                    activeImage === i ? 'border-[#cc0000]' : 'border-gray-200'
                  }`}
                >
                  {img ? (
                    <Image src={img} alt="" width={64} height={64} className="object-cover w-full h-full" />
                  ) : (
                    <div className="w-full h-full bg-gray-200" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight mb-2">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-5">
            <span className="text-3xl font-black text-[#cc0000]">
              {formatPrice(product.price)}
            </span>
            {product.in_stock ? (
              <span className="flex items-center gap-1 text-green-600 font-medium text-sm bg-green-50 px-2 py-1 rounded-full">
                <Check className="w-3.5 h-3.5" /> Na stanju
              </span>
            ) : (
              <span className="text-red-500 font-medium text-sm bg-red-50 px-2 py-1 rounded-full">
                Nije dostupno
              </span>
            )}
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {product.width && product.length && (
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                <Ruler className="w-4 h-4 text-[#cc0000]" />
                <div>
                  <p className="text-xs text-gray-500">Dimenzije</p>
                  <p className="font-semibold text-sm">{product.width} × {product.length} cm</p>
                </div>
              </div>
            )}
            {product.material && (
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                <Package className="w-4 h-4 text-[#cc0000]" />
                <div>
                  <p className="text-xs text-gray-500">Materijal</p>
                  <p className="font-semibold text-sm">{product.material}</p>
                </div>
              </div>
            )}
            {product.origin && (
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                <Globe className="w-4 h-4 text-[#cc0000]" />
                <div>
                  <p className="text-xs text-gray-500">Porijeklo</p>
                  <p className="font-semibold text-sm">{product.origin}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
              <Package className="w-4 h-4 text-[#cc0000]" />
              <div>
                <p className="text-xs text-gray-500">Kategorija</p>
                <p className="font-semibold text-sm capitalize">{product.category}</p>
              </div>
            </div>
          </div>

          {product.description && (
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 hover:bg-gray-50 font-bold text-lg transition-colors"
              >
                −
              </button>
              <span className="px-4 font-bold text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3 hover:bg-gray-50 font-bold text-lg transition-colors"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={!product.in_stock}
              className={`flex-1 flex items-center justify-center gap-2 font-bold py-3.5 px-6 rounded-xl transition-all text-lg ${
                added
                  ? 'bg-green-500 text-white'
                  : product.in_stock
                  ? 'bg-[#cc0000] hover:bg-[#a80000] text-white'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" /> Dodano u korpu!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" /> Dodaj u korpu
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center">
            Plaćanje pouzećem · Dostava 12 KM (besplatno iznad 200 KM)
          </p>
        </div>
      </div>
    </div>
  );
}
