import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="mb-4">
            <Image
              src="/logo-merinos-lockup.png"
              alt="Merinos Tepih Centar"
              width={816}
              height={686}
              className="h-14 sm:h-16 w-auto max-w-[260px] object-contain object-left opacity-95 brightness-0 invert"
            />
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Tepih Centar Merinos d.o.o. — vaš pouzdani partner za kvalitetne tepihe
            u Sarajevu i cijeloj Bosni i Hercegovini.
          </p>
          <div className="flex flex-col gap-2 mt-4 text-sm">
            <a
              href="https://www.facebook.com/MERINOS.Sarajevo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              97K pratitelja na Facebooku
            </a>
            <a
              href="https://www.instagram.com/tepih_centar_merinos/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5c3.176 0 5.75-2.574 5.75-5.75v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 1.8h8.5c2.182 0 3.95 1.768 3.95 3.95v8.5c0 2.182-1.768 3.95-3.95 3.95h-8.5c-2.182 0-3.95-1.768-3.95-3.95v-8.5c0-2.182 1.768-3.95 3.95-3.95zm9.2 1.4a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2zm-4.95 1.2a5.6 5.6 0 100 11.2 5.6 5.6 0 000-11.2zm0 1.8a3.8 3.8 0 110 7.6 3.8 3.8 0 010-7.6z"/></svg>
              Pratite nas na Instagramu
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Kontakt</h3>
          <div className="flex flex-col gap-3 text-sm">
            <a
              href="tel:+38762758310"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#cc0000] shrink-0" />
              +387 62 758 310
            </a>
            <a
              href="mailto:merinostepihcentar@gmail.com"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#cc0000] shrink-0" />
              merinostepihcentar@gmail.com
            </a>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#cc0000] shrink-0 mt-0.5" />
              <span>Sarajevo, Bosna i Hercegovina</span>
            </div>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Korisni linkovi</h3>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/shop" className="hover:text-white transition-colors">Svi tepisi</Link>
            <Link href="/shop?category=asude" className="hover:text-white transition-colors">Asude</Link>
            <Link href="/shop?category=klasicni" className="hover:text-white transition-colors">Klasični tepisi</Link>
            <Link href="/shop?category=moderni" className="hover:text-white transition-colors">Moderni tepisi</Link>
            <Link href="/shop?category=stazaci" className="hover:text-white transition-colors">Stazači</Link>
            <div className="border-t border-gray-700 pt-2 mt-2 flex flex-col gap-2">
              <Link href="/privacy" className="hover:text-white transition-colors">Politika privatnosti</Link>
              <Link href="/uvjeti" className="hover:text-white transition-colors">Uvjeti korištenja</Link>
              <Link href="/povrat" className="hover:text-white transition-colors">Povrat i reklamacije</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Tepih Centar Merinos d.o.o. — Sva prava zadržana.
      </div>
    </footer>
  );
}
