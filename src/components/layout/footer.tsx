import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 bg-[#eef7f0] pb-28 pt-10 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <img src="/logo-sakho-apple.png" alt="Logo Sakho Apple" className="h-11 w-11 shrink-0 rounded-full border border-[#cfe6d6] bg-white object-cover" />
            <span className="text-lg font-black leading-none text-[#0a4d2e]">Sakho<br />Apple</span>
          </div>
          <p className="mt-3 text-sm font-medium text-[#46624f]">Boutique de téléphones à la Médina, Dakar. Paiement à la livraison : Wave, Orange Money ou espèces. Facture à chaque achat.</p>
          <div className="mt-4 flex gap-2">
            <a href="https://wa.me/221781395893" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#087f3c] px-4 py-2 text-sm font-bold text-white">WhatsApp</a>
            <a href="tel:+221781395893" className="rounded-full border-2 border-[#087f3c] px-4 py-2 text-sm font-bold text-[#0a4d2e]">Appeler</a>
          </div>
        </div>
        <div>
          <h4 className="font-black text-[#0a4d2e]">Acheter</h4>
          <ul className="mt-3 space-y-2 text-sm font-medium text-[#46624f]">
            <li><Link href="/products?cat=iphone">iPhone</Link></li>
            <li><Link href="/products?cat=samsung">Samsung</Link></li>
            <li><Link href="/products?cat=pixel">Google Pixel</Link></li>
            <li><Link href="/products?cat=accessoires">Accessoires Apple</Link></li>
            <li><Link href="/exchange">Échanger mon téléphone</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black text-[#0a4d2e]">Vous aider</h4>
          <ul className="mt-3 space-y-2 text-sm font-medium text-[#46624f]">
            <li><Link href="/#infos">Livraison et garantie</Link></li>
            <li><Link href="/about">Qui sommes-nous ?</Link></li>
            <li><Link href="/cart">Mon panier</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black text-[#0a4d2e]">Nous trouver</h4>
          <p className="mt-3 flex items-start gap-2 text-sm font-medium text-[#46624f]"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />Medina Rue 37 angle 20, Dakar, Sénégal</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-medium text-[#46624f]"><Phone className="h-4 w-4 shrink-0" />78 139 58 93 · 70 377 97 97</p>
          <p className="mt-2 text-sm font-medium text-[#46624f]">sakho1555@gmail.com</p>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-4 text-xs font-medium text-[#46624f]">© {new Date().getFullYear()} Sakho Apple. Tous droits réservés.</p>
    </footer>
  );
}
