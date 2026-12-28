'use client';
import Link from 'next/link';
import { notFound, useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { ShieldCheck, Truck, ZoomIn } from 'lucide-react';
import { CATEGORY_LABELS, WHATSAPP_NUMBER, formatFCFA } from '@/lib/catalog-voulani';
import { useCatalog } from '@/lib/use-catalog';
import { DeliveryDateLine, FavButton, ProductCard, ProductImage } from '@/components/shop';
import { useCart } from '@/context/CartContext';

const COLORS = [
  { name: 'Noir', hex: '#1c1c1e' }, { name: 'Blanc', hex: '#f2f2f0' },
  { name: 'Bleu', hex: '#3b5bdb' }, { name: 'Vert', hex: '#2f9e44' },
];

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { addToCart, addWithFeedback } = useCart();
  const { products: CATALOG, loading } = useCatalog();
  const product = CATALOG.find(p => p.slug === slug);
  const [variant, setVariant] = useState(0);
  const [color, setColor] = useState(COLORS[0]);
  const [zoom, setZoom] = useState(false);
  if (loading) return <p className="mx-auto max-w-6xl px-4 pt-10 text-center font-bold text-[#46624f]">Chargement du produit…</p>;
  if (!product) notFound();
  const v = product.variants[variant];
  const add = () => {
    if (!v.price) return;
    addToCart({ id: `${product.slug}-${v.label}-${color.name}`, productId: product.slug, name: `${product.name} (${product.condition})`, storage: `${v.label} · ${color.name}`, price: v.price, quantity: 1, thumbnail: product.image });
  };
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Bonjour Sakho Apple ! Je souhaite commander : ${product.name} (${product.condition}), ${v.label}, couleur ${color.name}${v.price ? `, ${formatFCFA(v.price)}` : ''}.`)}`;
  const similar = CATALOG.filter(p => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-5 pb-24 md:pb-5">
      <div className="grid gap-6 md:grid-cols-2">
        <div data-product-photo className="relative rounded-[1.8rem] bg-[#e8f5ec] p-6">
          <span className="absolute left-4 top-4 rounded-full bg-[#087f3c] px-3 py-1 text-xs font-bold text-white">{product.condition}</span>
          <FavButton slug={product.slug} className="absolute right-4 top-4 z-10" />
          <button type="button" aria-label={zoom ? 'Réduire la photo' : 'Zoomer sur la photo'} onClick={() => setZoom(z => !z)}
            className="block w-full cursor-zoom-in overflow-hidden rounded-[1.4rem]">
            <span className={`block transition-transform duration-300 ${zoom ? 'scale-[1.7]' : 'scale-100'}`}>
              <ProductImage product={product} className="mx-auto h-80 w-full sm:h-96" />
            </span>
          </button>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-sm font-bold text-[#46624f]"><ZoomIn className="h-4 w-4 text-[#087f3c]" />Touchez la photo pour zoomer</p>
        </div>
        <div>
          <p className="text-sm font-bold text-[#087f3c]">{CATEGORY_LABELS[product.category]}</p>
          <h1 className="mt-1 text-4xl font-black leading-tight text-[#0a4d2e]">{product.name}</h1>
          <p className="mt-1 font-medium text-[#46624f]">{product.condition === 'Scellé' ? 'Neuf, scellé, jamais ouvert.' : 'Venant, vérifié en boutique avant la vente.'}</p>
          <p className="mt-4 text-4xl font-black text-[#0a4d2e]">{v.price ? formatFCFA(v.price) : 'Épuisé'}</p>
          <p className="mt-1 font-bold text-[#087f3c]">{v.price ? product.stockNote : 'Cette variante est épuisée'}</p>

          <h2 className="mt-6 font-black text-[#0a4d2e]">Couleur : {color.name}</h2>
          <div className="mt-2 flex gap-2">
            {COLORS.map(c => (
              <button key={c.name} aria-label={c.name} onClick={() => setColor(c)}
                className={`h-11 w-11 rounded-full border border-black/10 ${color.name === c.name ? 'ring-4 ring-[#087f3c] ring-offset-2' : ''}`}
                style={{ backgroundColor: c.hex }} />
            ))}
          </div>

          <h2 className="mt-6 font-black text-[#0a4d2e]">Capacité / version</h2>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {product.variants.map((x, i) => (
              <button key={x.label} disabled={!x.price} onClick={() => setVariant(i)}
                className={`rounded-[1.1rem] border-2 p-3 text-left ${i === variant ? 'border-[#087f3c] bg-[#e8f5ec]' : 'border-[#cfe6d6] bg-white'} ${!x.price ? 'opacity-40' : ''}`}>
                <span className="block text-sm font-bold text-[#0a4d2e]">{x.label}</span>
                <span className="block font-black text-[#0a4d2e]">{x.price ? formatFCFA(x.price) : 'Épuisé'}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-2 text-sm font-medium text-[#46624f]">
            <p className="flex items-start gap-2"><Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#087f3c]" /><span><DeliveryDateLine /> Régions possibles, paiement à la livraison.</span></p>
            <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#087f3c]" />Garantie 1 mois Sakho Apple, facture incluse.</p>
          </div>

          <div className="fixed inset-x-0 bottom-[4.75rem] z-40 flex gap-2 px-4 md:static md:mt-6 md:px-0">
            <button onClick={() => { add(); router.push('/cart'); }} disabled={!v.price} className="flex-1 rounded-full bg-[#087f3c] py-3.5 text-center font-black text-white shadow-lg disabled:opacity-40">Commander</button>
            <button onClick={e => { if (!v.price) return; const img = document.querySelector<HTMLElement>('[data-product-photo] img'); addWithFeedback({ id: `${product.slug}-${v.label}-${color.name}`, productId: product.slug, name: `${product.name} (${product.condition})`, storage: `${v.label} · ${color.name}`, price: v.price, quantity: 1, thumbnail: product.image }, img); }} disabled={!v.price} className="flex-1 rounded-full border-2 border-[#087f3c] bg-white py-3.5 font-black text-[#0a4d2e] shadow-lg disabled:opacity-40">Ajouter au panier</button>
          </div>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-black text-[#0a4d2e]">Fiche technique</h2>
        <dl className="mt-3 overflow-hidden rounded-[1.4rem] border border-[#cfe6d6]">
          {[['Modèle', product.name], ['État', product.condition], ['Capacité / version', v.label], ['Couleur', color.name], ['Garantie', '1 mois, avec facture'], ['Paiement', 'À la livraison : Wave, Orange Money, espèces'], ['Boutique', 'Medina Rue 37 angle 20, Dakar']].map(([k, val], i) => (
            <div key={k} className={`grid grid-cols-2 px-5 py-3 ${i % 2 ? 'bg-white' : 'bg-[#e8f5ec]'}`}>
              <dt className="font-bold text-[#46624f]">{k}</dt><dd className="font-black text-[#0a4d2e]">{val}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-black text-[#0a4d2e]">À comparer</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {similar.map(p => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
      <Link href="/products" className="mt-8 inline-block font-bold text-[#087f3c]">← Retour à la boutique</Link>
    </div>
  );
}
