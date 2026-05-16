'use client';

import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice, getDeliveryFee } from '@/lib/utils';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, totalItems } =
    useCart();

  const delivery = getDeliveryFee(subtotal);
  const total = subtotal + delivery;
  const freeOver = Number(process.env.NEXT_PUBLIC_FREE_DELIVERY_OVER ?? 200);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b bg-[#cc0000] text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="font-bold text-lg">Korpa ({totalItems})</h2>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
              <ShoppingBag className="w-16 h-16 opacity-30" />
              <p className="text-lg font-medium">Korpa je prazna</p>
              <button
                onClick={closeCart}
                className="text-[#cc0000] font-medium hover:underline"
              >
                Pogledaj tepise →
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                    {item.product.images[0] ? (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs text-center p-1">
                        Nema slike
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm leading-tight line-clamp-2">
                      {item.product.name}
                    </p>
                    {item.product.width && item.product.length && (
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.product.width}×{item.product.length}cm
                      </p>
                    )}
                    <p className="text-[#cc0000] font-bold mt-1">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-medium w-6 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="ml-auto w-7 h-7 rounded-full hover:bg-red-100 text-red-500 flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t px-4 py-4 bg-white">
            {subtotal < freeOver && (
              <p className="text-xs text-gray-500 mb-3 text-center">
                Dodajte još{' '}
                <span className="font-bold text-[#cc0000]">
                  {formatPrice(freeOver - subtotal)}
                </span>{' '}
                za besplatnu dostavu
              </p>
            )}
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Proizvodi</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 mb-3">
              <span>Dostava</span>
              <span>{delivery === 0 ? 'BESPLATNA' : formatPrice(delivery)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg mb-4 border-t pt-3">
              <span>Ukupno</span>
              <span className="text-[#cc0000]">{formatPrice(total)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-[#cc0000] hover:bg-[#a80000] text-white text-center font-bold py-3.5 rounded-xl transition-colors text-lg"
            >
              Naruči
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
