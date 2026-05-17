export const metadata = { title: 'Uvjeti korištenja | Tepih Centar Merinos' };

export default function UvjetiPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black text-gray-900 mb-8">Uvjeti korištenja</h1>
      <div className="text-gray-700 leading-relaxed space-y-6">
        <p>
          Korištenjem web stranice tepihcentarmerinos.ba prihvatate ove uvjete korištenja.
          Molimo vas da ih pažljivo pročitate.
        </p>
        <h2 className="text-xl font-bold text-gray-900">O nama</h2>
        <p>
          Tepih Centar Merinos d.o.o. je registrovano preduzeće sa sjedištem u
          Sarajevu, Bosna i Hercegovina.
        </p>
        <h2 className="text-xl font-bold text-gray-900">Narudžbe i kupovina</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Narudžbe se vrše putem web stranice, WhatsApp-a ili Vibera.</li>
          <li>Sve cijene su iskazane u konvertibilnim markama (KM) s uračunatim PDV-om.</li>
          <li>Dostava na adresu — cijena i rok dogovara se pri narudžbi.</li>
          <li>Plaćanje se vrši pouzećem — gotovinom ili karticom pri preuzimanju.</li>
          <li>Narudžba postaje obavezujuća nakon telefonske potvrde od strane naših zaposlenika.</li>
        </ul>
        <h2 className="text-xl font-bold text-gray-900">Isporuka</h2>
        <p>
          Isporuku vršimo na teritoriji Bosne i Hercegovine. Rok isporuke je 1–5 radnih
          dana, zavisno od lokacije. Za udaljene lokacije može biti potrebno više vremena.
        </p>
        <h2 className="text-xl font-bold text-gray-900">Cijene i dostupnost</h2>
        <p>
          Zadržavamo pravo promjene cijena bez prethodne najave. U slučaju greške u
          cijeni, obavijestit ćemo vas prije isporuke.
        </p>
        <h2 className="text-xl font-bold text-gray-900">Kontakt</h2>
        <p>
          Za sva pitanja dostupni smo na:<br />
          <strong>Telefon/WhatsApp/Viber:</strong> +387 62 758 310<br />
          <strong>Email:</strong> merinostepihcentar@gmail.com
        </p>
        <p className="text-sm text-gray-400 border-t pt-4 mt-8">
          Posljednja izmjena: April 2026
        </p>
      </div>
    </div>
  );
}
