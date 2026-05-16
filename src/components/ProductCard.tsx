'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300">
      {/* Image */}
      <Link
        href={`/carpet/${product.slug}`}
        className="block relative overflow-hidden bg-gray-50 aspect-[3/4]"
      >
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
            <span className="text-5xl opacity-10">🏺</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300 flex items-end justify-center pb-4">
          <span className="flex items-center gap-1.5 bg-white text-gray-900 font-semibold text-xs px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 shadow-md">
            <Eye className="w-3.5 h-3.5" />
            Pogledaj
          </span>
        </div>

        {/* Out of stock overlay */}
        {!product.in_stock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-gray-800 font-bold px-3 py-1 rounded-full text-xs">
              Nije dostupno
            </span>
          </div>
        )}

        {/* Featured badge */}
        {product.featured && product.in_stock && (
          <span className="absolute top-2 left-2 bg-[#cc0000] text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide uppercase">
            Istaknuto
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="p-3">
        <Link href={`/carpet/${product.slug}`}>
          <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 hover:text-[#cc0000] transition-colors mb-1">
            {product.name}
          </h3>
        </Link>
        {product.width && product.length && (
          <p className="text-[11px] text-gray-400 mb-2.5">
            {product.width} × {product.length} cm
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-base font-black text-[#cc0000]">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => product.in_stock && addItem(product)}
            disabled={!product.in_stock}
            aria-label="Dodaj u korpu"
            className="flex items-center gap-1 bg-[#cc0000] hover:bg-[#a80000] active:scale-95 disabled:bg-gray-200 disabled:cursor-not-allowed text-white px-2.5 py-1.5 rounded-lg transition-all text-xs font-semibold"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Dodaj
          </button>
        </div>
      </div>
    </div>
  );
}
