export const metadata = { title: 'Povrat i reklamacije | Tepih Centar Merinos' };

export default function PovratPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black text-gray-900 mb-8">Povrat i reklamacije</h1>
      <div className="text-gray-700 leading-relaxed space-y-6">
        <p>
          Vaše zadovoljstvo nam je na prvom mjestu. Ukoliko niste zadovoljni kupljenim
          artiklom, imate pravo na povrat ili zamjenu.
        </p>
        <h2 className="text-xl font-bold text-gray-900">Pravo na odustanak</h2>
        <p>
          U skladu sa Zakonom o zaštiti potrošača BiH, imate pravo na odustanak od
          kupovine u roku od <strong>14 dana</strong> od dana preuzimanja robe, bez
          navođenja razloga.
        </p>
        <h2 className="text-xl font-bold text-gray-900">Uvjeti povrata</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Artikal mora biti nekorišten i u originalnom stanju.</li>
          <li>Artikal mora biti vraćen u originalnoj ambalaži (ako je primjenjivo).</li>
          <li>Uz artikal priložite potvrdu o kupovini.</li>
        </ul>
        <h2 className="text-xl font-bold text-gray-900">Kako inicirati povrat?</h2>
        <p>
          Kontaktirajte nas putem telefona, WhatsApp-a ili Vibera na broj{' '}
          <strong>+387 62 758 310</strong> ili emailom na{' '}
          <strong>merinostepihcentar@gmail.com</strong>. Dogovorit ćemo preuzimanje
          robe o vašoj ili našoj trošak, zavisno od razloga povrata.
        </p>
        <h2 className="text-xl font-bold text-gray-900">Povrat novca</h2>
        <p>
          Ukoliko je kupovina plaćena pouzećem i odobren je povrat, novac vam
          vraćamo u roku od 7 radnih dana od preuzimanja vraćene robe.
        </p>
        <h2 className="text-xl font-bold text-gray-900">Reklamacije na oštećenu robu</h2>
        <p>
          Ukoliko ste primili oštećenu robu, fotografišite štetu i odmah nas
          kontaktirajte. Organizovat ćemo besplatnu zamjenu ili povrat.
        </p>
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 mt-6">
          <p className="font-semibold text-gray-900 mb-2">Kontakt za reklamacije:</p>
          <p>📞 <strong>+387 62 758 310</strong> (WhatsApp / Viber / Poziv)</p>
          <p>✉️ <strong>merinostepihcentar@gmail.com</strong></p>
        </div>
        <p className="text-sm text-gray-400 border-t pt-4 mt-8">
          Posljednja izmjena: April 2026
        </p>
      </div>
    </div>
  );
}
