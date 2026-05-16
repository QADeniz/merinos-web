import Link from 'next/link';
import { CheckCircle, Phone, ArrowRight } from 'lucide-react';

export default function OrderConfirmedPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-green-600" />
      </div>
      <h1 className="text-3xl font-black text-gray-900 mb-3">Narudžba primljena!</h1>
      <p className="text-gray-600 text-lg mb-6 leading-relaxed">
        Hvala vam na narudžbi! Naš tim će vas kontaktirati u najkraćem mogućem roku
        radi potvrde i dogovora o dostavi.
      </p>
      <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
        <h2 className="font-bold text-gray-900 mb-3">Kontakt:</h2>
        <a
          href="tel:+38762758310"
          className="flex items-center gap-2 text-[#cc0000] font-medium hover:underline"
        >
          <Phone className="w-4 h-4" />
          +387 62 758 310
        </a>
        <p className="text-sm text-gray-500 mt-2">
          Radimo svakim danom od 9:00 do 18:00
        </p>
      </div>
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 bg-[#cc0000] hover:bg-[#a80000] text-white font-bold px-8 py-3.5 rounded-xl transition-colors"
      >
        Nastavi kupovinu
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
