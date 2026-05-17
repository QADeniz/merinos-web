'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff } from 'lucide-react';
import {
  getPersistedAdminPassword,
  getRememberMePreference,
  setRememberMePreference,
  setStoredAdminPassword,
} from '@/lib/admin-auth-client';

async function verifyAdminPassword(password: string): Promise<boolean> {
  const res = await fetch('/api/admin/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return res.ok;
}

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    async function restore() {
      const remembered = getRememberMePreference();
      const persisted = getPersistedAdminPassword();

      if (!cancelled) {
        setRemember(remembered);
        if (persisted) setPassword(persisted);
      }

      if (remembered && persisted) {
        const ok = await verifyAdminPassword(persisted);
        if (cancelled) return;
        if (ok) {
          setStoredAdminPassword(persisted, true);
          router.replace('/admin/products');
          return;
        }
        setError('Sačuvana sesija više nije važeća. Unesite lozinku ponovo.');
      }

      if (!cancelled) setCheckingSession(false);
    }

    restore();
    return () => {
      cancelled = true;
    };
  }, [router]);

  function handleRememberChange(checked: boolean) {
    setRemember(checked);
    setRememberMePreference(checked);
    if (checked && password) {
      setStoredAdminPassword(password, true);
    }
    if (!checked) {
      setError('');
    }
  }

  function persistPasswordIfRemembered(value: string) {
    if (remember && value) {
      setStoredAdminPassword(value, true);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const ok = await verifyAdminPassword(password);
    if (ok) {
      setStoredAdminPassword(password, remember);
      if (remember) {
        setRememberMePreference(true);
      }
      router.push('/admin/products');
    } else {
      setError('Pogrešna lozinka');
    }
    setLoading(false);
  }

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#cc0000] border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#cc0000] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-black text-gray-900">Admin Panel</h1>
          <p className="text-gray-500 text-sm mt-1">Tepih Centar Merinos</p>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
          autoComplete="on"
        >
          <input
            type="text"
            name="username"
            autoComplete="username"
            value="admin"
            readOnly
            tabIndex={-1}
            aria-hidden
            className="sr-only"
          />
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Lozinka
          </label>
          <div className="relative mb-4">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={(e) => persistPasswordIfRemembered(e.target.value)}
              className={`w-full border rounded-xl px-4 py-3 text-sm pr-10 focus:outline-none transition-colors ${
                error ? 'border-red-400' : 'border-gray-200 focus:border-[#cc0000]'
              }`}
              placeholder="Unesite lozinku"
              name="password"
              autoComplete="current-password"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <label className="flex items-center gap-2.5 mb-4 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => handleRememberChange(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 accent-[#cc0000] cursor-pointer"
            />
            <span className="text-sm text-gray-600">Zapamti me na ovom uređaju</span>
          </label>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <button
            type="submit"
            disabled={loading || !password}
            className="w-full bg-[#cc0000] hover:bg-[#a80000] disabled:bg-gray-300 text-white font-bold py-3 rounded-xl transition-colors"
          >
            {loading ? 'Prijavljivanje...' : 'Prijava'}
          </button>
        </form>
      </div>
    </div>
  );
}
