'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { LogOut, Upload, Loader2, Save, MonitorPlay, Package } from 'lucide-react';
import type { HeroSlide } from '@/lib/hero-slides-data';
import { isHeroSlide } from '@/lib/hero-slides-data';
import {
  clearStoredAdminPassword,
  getStoredAdminPassword,
} from '@/lib/admin-auth-client';

export default function AdminHeroPage() {
  const router = useRouter();
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const pwd = getStoredAdminPassword();
    if (!pwd) {
      router.push('/admin');
      return;
    }
    fetch('/api/hero-slides')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: unknown) => {
        if (Array.isArray(d) && d.length > 0 && d.every(isHeroSlide)) {
          setSlides(d as HeroSlide[]);
        }
      })
      .catch(() => setError('Ne mogu učitati slajdove.'))
      .finally(() => setLoading(false));
  }, [router]);

  function patchSlide(index: number, field: keyof HeroSlide, value: string) {
    setSlides((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)),
    );
    setMessage('');
    setError('');
  }

  async function uploadImage(index: number, file: File) {
    const pwd = getStoredAdminPassword() ?? '';
    setUploadingIdx(index);
    setError('');
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'x-admin-password': pwd },
      body: fd,
    });
    if (res.ok) {
      const { url } = (await res.json()) as { url: string };
      patchSlide(index, 'image', url);
      setMessage('Slika uploadana. Ne zaboravi sačuvati izmjene.');
    } else {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? `Upload greška (${res.status})`);
    }
    setUploadingIdx(null);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const pwd = getStoredAdminPassword() ?? '';
    setSaving(true);
    setMessage('');
    setError('');
    const res = await fetch('/api/hero-slides', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': pwd,
      },
      body: JSON.stringify({ slides }),
    });
    if (res.ok) {
      const next = await res.json();
      if (Array.isArray(next) && next.every(isHeroSlide)) {
        setSlides(next as HeroSlide[]);
      }
      setMessage('Sačuvano. Početna stranica će prikazati nove slajdove.');
    } else {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? 'Greška pri čuvanju.');
    }
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#cc0000] border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <div className="bg-[#cc0000] text-white px-4 py-4">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MonitorPlay className="w-6 h-6" />
            <h1 className="font-bold text-lg">Hero slajdovi — početna</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/products"
              className="flex items-center gap-1.5 text-sm hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Package className="w-4 h-4" />
              Tepisi
            </Link>
            <button
              type="button"
              onClick={() => {
                clearStoredAdminPassword();
                router.push('/admin');
              }}
              className="flex items-center gap-2 text-sm hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Odjava
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
          Ovi slajdovi su veliki baner na vrhu početne stranice. Uploadajte slike kroz admin — na
          lokalu idu u <code className="text-xs bg-gray-200 px-1 rounded">public/uploads/</code>, u
          produkciji u Supabase storage ako je podešen.
        </p>

        {message && (
          <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
            {message}
          </p>
        )}
        {error && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
            {error}
          </p>
        )}

        <form onSubmit={handleSave} className="space-y-10">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-800">Slajd {i + 1}</p>
              </div>
              <div className="p-4 md:p-6 grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Slika
                  </p>
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                    {slide.image ? (
                      <Image
                        src={slide.image}
                        alt={`Slajd ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                    ) : null}
                  </div>
                  <input
                    ref={(el) => {
                      fileRefs.current[i] = el;
                    }}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadImage(i, f);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    disabled={uploadingIdx === i}
                    onClick={() => fileRefs.current[i]?.click()}
                    className="mt-3 w-full flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                  >
                    {uploadingIdx === i ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    Upload nove slike
                  </button>
                  <label className="block mt-3 text-xs font-medium text-gray-500 mb-1">
                    URL slike (ručno ili nakon uploada)
                  </label>
                  <input
                    type="text"
                    value={slide.image}
                    onChange={(e) => patchSlide(i, 'image', e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"
                    placeholder="/uploads/... ili https://..."
                  />
                </div>
                <div className="space-y-3">
                  {(
                    [
                      ['tag', 'Oznaka (mali tekst iznad naslova)'],
                      ['line1', 'Prvi dio naslova'],
                      ['accent', 'Naglašeni dio naslova (crveno)'],
                      ['sub', 'Opis'],
                      ['cta', 'Tekst na dugmetu'],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        {label}
                      </label>
                      <input
                        type="text"
                        value={slide[key]}
                        onChange={(e) => patchSlide(i, key, e.target.value)}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving || slides.length === 0}
              className="inline-flex items-center gap-2 bg-[#cc0000] hover:bg-[#a80000] disabled:bg-gray-300 text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Sačuvaj sve slajdove
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 font-medium px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Otvori početnu u novom tabu
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
