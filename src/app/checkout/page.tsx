'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Lock, Truck, CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice, getDeliveryFee } from '@/lib/utils';
import { buildWhatsAppUrl, buildViberUrl } from '@/lib/whatsapp';
import { CheckoutFormData } from '@/types';

const EMPTY_FORM: CheckoutFormData = {
  ime: '',
  prezime: '',
  adresa: '',
  grad: '',
  telefon: '',
  postanski_broj: '',
  email: '',
};

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function ViberIcon() {
  return (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
      <path d="M11.398.002C8.473.085 2.144 1.57.699 7.75c-.527 2.268-.6 4.785.27 6.988.64 1.642 1.957 3.02 3.458 4.024L3.552 24l5.034-1.878c3.918 1.15 9.085.72 12.3-1.782 2.668-2.08 3.796-5.392 3.91-8.612.14-3.896-.83-8.192-4.22-10.64C18.456.476 14.748-.088 11.4.002zm.356 1.917c2.97-.082 6.37.43 8.564 2.587 2.753 2.71 3.3 6.722 3.066 10.293-.148 2.595-1.17 5.164-3.328 6.74-2.796 2.074-7.287 2.413-10.66 1.262l-.408-.132-3.252 1.217.968-3.187-.238-.2C4.14 18.87 2.86 17.467 2.29 15.832c-.753-2.152-.636-4.563-.028-6.547C3.493 5.06 7.85 2.074 11.754 1.919zm.45 2.856c-.418-.012-.84.11-1.148.395-.427.39-.815.836-1.165 1.293-.456.587-.373 1.42.074 1.989.424.54.83 1.092 1.274 1.618.208.25.46.455.7.674-.207.342-.42.68-.64 1.015-.44.688-1.028 1.27-1.659 1.787-.49.4-1.044.696-1.573 1.028-.24-.27-.48-.54-.734-.797-.414-.43-.917-.9-1.55-.893-.492.005-.887.36-1.18.71-.35.418-.688.845-.964 1.305-.29.483-.13 1.124.256 1.495.917.886 2.006 1.702 3.297 1.885 1.405.196 2.798-.305 3.944-1.09 2.32-1.583 4.047-3.954 5.117-6.506.432-1.04.54-2.2.138-3.26-.344-.908-1.124-1.574-1.947-2.064-.56-.333-1.19-.574-1.84-.584l-.34-.001z"/>
    </svg>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState<CheckoutFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<CheckoutFormData>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const delivery = getDeliveryFee(subtotal);
  const total = subtotal + delivery;
  const freeOver = Number(process.env.NEXT_PUBLIC_FREE_DELIVERY_OVER ?? 200);

  function validate(): boolean {
    const e: Partial<CheckoutFormData> = {};
    if (!form.ime.trim()) e.ime = 'Obavezno polje';
    if (!form.prezime.trim()) e.prezime = 'Obavezno polje';
    if (!form.adresa.trim()) e.adresa = 'Obavezno polje';
    if (!form.grad.trim()) e.grad = 'Obavezno polje';
    if (!form.telefon.trim()) e.telefon = 'Obavezno polje';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleChange(field: keyof CheckoutFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleWhatsApp() {
    if (!validate()) return;
    const url = buildWhatsAppUrl(items, form);
    window.open(url, '_blank');
  }

  function handleViber() {
    if (!validate()) return;
    const url = buildViberUrl(items, form);
    window.open(url, '_blank');
  }

  async function handleDirect() {
    if (!validate()) return;
    setSending(true);
    try {
      const res = await fetch('/api/send-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, form }),
      });
      if (res.ok) {
        setSent(true);
        clearCart();
        setTimeout(() => router.push('/order-confirmed'), 1500);
      } else {
        alert('Došlo je do greške. Molimo kontaktirajte nas direktno.');
      }
    } catch {
      alert('Greška pri slanju. Pokušajte ponovo.');
    } finally {
      setSending(false);
    }
  }

  if (items.length === 0 && !sent) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-700 mb-4">Korpa je prazna</h1>
        <Link href="/shop" className="text-[#cc0000] hover:underline font-medium">
          ← Nazad na tepise
        </Link>
      </div>
    );
  }

  const inputClass = (field: keyof CheckoutFormData) =>
    `w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors ${
      errors[field]
        ? 'border-red-400 focus:border-red-400'
        : 'border-gray-200 focus:border-[#cc0000]'
    }`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-black text-gray-900 mb-8">Podaci za dostavu</h1>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Form */}
        <div>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Ime <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.ime}
                  onChange={(e) => handleChange('ime', e.target.value)}
                  className={inputClass('ime')}
                  placeholder="Vaše ime"
                />
                {errors.ime && <p className="text-red-500 text-xs mt-1">{errors.ime}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Prezime <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.prezime}
                  onChange={(e) => handleChange('prezime', e.target.value)}
                  className={inputClass('prezime')}
                  placeholder="Vaše prezime"
                />
                {errors.prezime && <p className="text-red-500 text-xs mt-1">{errors.prezime}</p>}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Adresa <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.adresa}
                onChange={(e) => handleChange('adresa', e.target.value)}
                className={inputClass('adresa')}
                placeholder="Ulica i broj"
              />
              {errors.adresa && <p className="text-red-500 text-xs mt-1">{errors.adresa}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Grad <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.grad}
                onChange={(e) => handleChange('grad', e.target.value)}
                className={inputClass('grad')}
                placeholder="Vaš grad"
              />
              {errors.grad && <p className="text-red-500 text-xs mt-1">{errors.grad}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Telefon <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={form.telefon}
                onChange={(e) => handleChange('telefon', e.target.value)}
                className={inputClass('telefon')}
                placeholder="+387 61 000 000"
              />
              {errors.telefon && <p className="text-red-500 text-xs mt-1">{errors.telefon}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Poštanski broj <span className="text-gray-400 font-normal">(neobavezno)</span>
              </label>
              <input
                type="text"
                value={form.postanski_broj}
                onChange={(e) => handleChange('postanski_broj', e.target.value)}
                className={inputClass('postanski_broj')}
                placeholder="71000"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email adresa <span className="text-gray-400 font-normal">(neobavezno)</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={inputClass('email')}
                placeholder="vas@email.com"
              />
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2 font-semibold text-gray-800 mb-1">
                <div className="w-3 h-3 rounded-full bg-[#cc0000]" />
                Plaćanje prilikom preuzimanja
              </div>
              <p className="text-sm text-gray-500 ml-5">
                Plaćanje gotovinom ili karticom prilikom dostave
              </p>
            </div>

            <p className="text-sm font-semibold text-gray-700 mb-3">
              Pošaljite narudžbu putem:
            </p>

            {/* Order buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handleWhatsApp}
                className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1fb859] text-white font-bold py-4 rounded-xl transition-colors text-base w-full"
              >
                <WhatsAppIcon />
                Naruči putem WhatsAppa
              </button>

              <button
                onClick={handleViber}
                className="flex items-center justify-center gap-3 bg-[#7360f2] hover:bg-[#5d4fd0] text-white font-bold py-4 rounded-xl transition-colors text-base w-full"
              >
                <ViberIcon />
                Naruči putem Vibera
              </button>

              <div className="relative flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400 font-medium">ili</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <button
                onClick={handleDirect}
                disabled={sending || sent}
                className="flex items-center justify-center gap-3 bg-[#cc0000] hover:bg-[#a80000] disabled:bg-gray-400 text-white font-bold py-4 rounded-xl transition-colors text-base w-full"
              >
                {sending ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Šaljem narudžbu...</>
                ) : sent ? (
                  <><CheckCircle className="w-5 h-5" /> Narudžba poslana!</>
                ) : (
                  <><Lock className="w-5 h-5" /> NARUČITE</>
                )}
              </button>
              <p className="text-xs text-gray-400 text-center">
                Narudžba će biti poslana direktno na email vlasnika
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-3 text-center">
            Država: Bosna i Hercegovina
          </p>
        </div>

        {/* Order summary */}
        <div>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-24">
            <h2 className="font-bold text-lg text-gray-900 mb-4">Vaša narudžba</h2>

            <div className="flex flex-col gap-3 mb-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3 items-start">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    {item.product.images[0] ? (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        width={56}
                        height={56}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">
                        Slika
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight">
                      {item.product.name}
                    </p>
                    {item.product.width && item.product.length && (
                      <p className="text-xs text-gray-400">
                        {item.product.width}×{item.product.length}cm
                      </p>
                    )}
                    <p className="text-xs text-gray-400">× {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-gray-900 shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Proizvod</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> Dostava:
                </span>
                <span className={delivery === 0 ? 'text-green-600 font-medium' : ''}>
                  {delivery === 0 ? 'BESPLATNA' : formatPrice(delivery)}
                </span>
              </div>
              {subtotal < freeOver && (
                <p className="text-xs text-gray-400 text-right">
                  Još {formatPrice(freeOver - subtotal)} do besplatne dostave
                </p>
              )}
              <div className="flex justify-between font-black text-lg border-t pt-3">
                <span>Ukupno</span>
                <span className="text-[#cc0000]">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
