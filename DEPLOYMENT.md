# Kako postaviti stranicu LIVE — Korak po korak

## Šta vam treba (sve besplatno osim Vercel Pro):

1. Supabase nalog — https://supabase.com (besplatno)
2. Resend nalog — https://resend.com (besplatno)
3. GitHub nalog — https://github.com (besplatno)
4. Vercel nalog — https://vercel.com (Pro plan, $20/mj)

---

## KORAK 1 — Supabase (baza podataka)

1. Idite na https://supabase.com i kreirajte novi projekat
2. Zapišite:
   - Project URL (izgleda kao: https://abcdef.supabase.co)
   - anon public key (Settings → API → Project API keys → anon public)
   - service_role key (Settings → API → Project API keys → service_role)
3. Idite na SQL Editor i kopirajte sadržaj fajla `supabase-setup.sql` i pokrenite ga

---

## KORAK 2 — Resend (email notifikacije)

1. Idite na https://resend.com i registrujte se
2. Kreirajte API key (Settings → API Keys → Create API Key)
3. Za slanje sa vaše domene (tepihcentarmerinos.ba), dodajte DNS zapis koji će vam Resend pokazati
   (ili koristite besplatni @resend.dev email za testiranje)

---

## KORAK 3 — GitHub (kod)

1. Idite na https://github.com i kreirajte novi repozitorij (npr. "merinos-web")
2. Otvorite Terminal u ovom folderu i pokrenite:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/VAŠ_USERNAME/merinos-web.git
git push -u origin main
```

---

## KORAK 4 — Vercel (hosting)

1. Idite na https://vercel.com i prijavite se sa GitHub nalogom
2. Kliknite "Add New Project"
3. Odaberite vaš "merinos-web" repozitorij
4. Dodajte environment variables (Settings → Environment Variables):

```
NEXT_PUBLIC_SUPABASE_URL=https://vaš-projekat.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
RESEND_API_KEY=re_...
ADMIN_PASSWORD=odaberite_jaku_lozinku
NEXT_PUBLIC_WHATSAPP_NUMBER=38762758310
NEXT_PUBLIC_VIBER_NUMBER=38762758310
NEXT_PUBLIC_OWNER_EMAIL=merinostepihcentar@gmail.com
NEXT_PUBLIC_SITE_URL=https://tepihcentarmerinos.ba
```

5. Kliknite "Deploy" — stranica ide live za ~2 minute!

---

## KORAK 5 — Domena (tepihcentarmerinos.ba)

1. Registrujte domen **tepihcentarmerinos.ba** kod .ba registrara (npr. NIC.ba ili vaš hosting provajder)
2. U Vercel: projekat → **Settings** → **Domains** → **Add**:
   - `tepihcentarmerinos.ba`
   - `www.tepihcentarmerinos.ba` (preporučeno)
3. Kod registrara dodajte DNS zapise koje Vercel prikaže (obično):
   - **A** zapis: `@` → `76.76.21.21`
   - **CNAME**: `www` → `cname.vercel-dns.com`
4. Sačekajte propagaciju DNS-a (nekoliko minuta do 24h)
5. U Vercel env postavite: `NEXT_PUBLIC_SITE_URL=https://tepihcentarmerinos.ba`
6. Za email narudžbe (Resend): verifikujte domenu i dodajte `RESEND_FROM_EMAIL=narudzbe@tepihcentarmerinos.ba`

---

## KORAK 6 — Testiranje

1. Otvorite tepihcentarmerinos.ba u browseru
2. Dodajte testni tepih u Admin panelu: tepihcentarmerinos.ba/admin
3. Lozinka: ono što ste unijeli kao ADMIN_PASSWORD
4. Probajte naručiti tepih — trebate dobiti WhatsApp/Viber poruku

---

## Admin panel

URL: https://tepihcentarmerinos.ba/admin
- Dodajte/editujte/brišite tepise
- Uploadujte slike
- Označite kao "Na stanju" ili "Nedostupno"
- Označite kao "Istaknuto" za naslovnicu

---

Za pomoć, pitajte Deniza u Cursor chatu!
