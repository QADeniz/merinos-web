export const metadata = { title: 'Politika privatnosti | Tepih Centar Merinos' };

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black text-gray-900 mb-8">Politika privatnosti</h1>
      <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-6">
        <p>
          Tepih Centar Merinos d.o.o. (u daljem tekstu: &quot;Mi&quot;) se obavezuje da će štititi
          privatnost vaših ličnih podataka. Ova politika privatnosti objašnjava koje podatke
          prikupljamo, kako ih koristimo i štitimo.
        </p>
        <h2 className="text-xl font-bold text-gray-900 mt-6">Koje podatke prikupljamo?</h2>
        <p>
          Kada naručite proizvod putem naše web stranice, prikupljamo sljedeće podatke:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Ime i prezime</li>
          <li>Adresu za dostavu (ulica, grad, poštanski broj)</li>
          <li>Broj telefona</li>
          <li>Email adresu (ukoliko je navedena)</li>
          <li>Podatke o naručenim artiklima</li>
        </ul>
        <h2 className="text-xl font-bold text-gray-900 mt-6">Kako koristimo vaše podatke?</h2>
        <p>
          Vaše podatke koristimo isključivo u svrhu obrade i isporuke narudžbe.
          Ne prodajemo niti dijeli vaše podatke s trećim stranama, osim s dostavnim
          partnerima koji su neophodni za izvršenje isporuke.
        </p>
        <h2 className="text-xl font-bold text-gray-900 mt-6">Zaštita podataka</h2>
        <p>
          Vaši podaci se čuvaju na sigurnim serverima. Poduzimamo sve razumne tehničke
          i organizacijske mjere zaštite vaših ličnih podataka.
        </p>
        <h2 className="text-xl font-bold text-gray-900 mt-6">Vaša prava</h2>
        <p>
          Imate pravo na pristup, ispravku ili brisanje vaših ličnih podataka. Za sve
          upite u vezi sa zaštitom podataka možete nas kontaktirati na:
        </p>
        <p>
          <strong>Email:</strong> merinostepihcentar@gmail.com<br />
          <strong>Telefon:</strong> +387 62 758 310
        </p>
        <h2 className="text-xl font-bold text-gray-900 mt-6">Kolačići (Cookies)</h2>
        <p>
          Naša web stranica koristi isključivo neophodne kolačiće (npr. za pamćenje
          sadržaja korpe). Ne koristimo reklamne kolačiće niti dijeli vaše podatke
          s oglašivačkim platformama.
        </p>
        <p className="text-sm text-gray-400 border-t pt-4 mt-8">
          Posljednja izmjena: April 2026
        </p>
      </div>
    </div>
  );
}
