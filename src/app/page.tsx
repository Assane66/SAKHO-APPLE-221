'use client';
import Link from 'next/link';
import { BadgeCheck, Banknote, MessageCircle, Repeat, ShieldCheck, Truck } from 'lucide-react';
import { CATEGORY_LABELS, formatFCFA, minPrice } from '@/lib/catalog-voulani';
import { useCatalog } from '@/lib/use-catalog';
import { AnimatedStars, ProductCard, ProductImage } from '@/components/shop';

const budgets = [
  { label: 'Moins de 150 000 FCFA', href: '/products?max=150000' },
  { label: '150 000 à 300 000 FCFA', href: '/products?min=150000&max=300000' },
  { label: '300 000 à 550 000 FCFA', href: '/products?min=300000&max=550000' },
  { label: 'Plus de 550 000 FCFA', href: '/products?min=550000' },
];
const faq = [
  ['Comment je commande ?', 'Choisissez votre téléphone, ajoutez-le au panier, puis envoyez la commande sur WhatsApp. On confirme avec vous avant la livraison.'],
  ['Comment je paie ?', 'À la livraison, par Wave, Orange Money ou espèces. Vous payez quand vous recevez votre téléphone.'],
  ['Scellé ou venant, quelle différence ?', 'Scellé : neuf, jamais ouvert. Venant : téléphone venu de l’étranger, vérifié en boutique avant la vente.'],
  ['Quelle garantie ?', 'Garantie 1 mois Sakho Apple, avec facture à chaque achat.'],
  ['Vous livrez où ?', 'À Dakar en 24h et dans les régions. Les frais de livraison sont confirmés sur WhatsApp.'],
];

export default function HomePage() {
  const { products: CATALOG, loading } = useCatalog();
  const hero = CATALOG[0];
  const iphones = CATALOG.filter(p => p.category === 'iphone').slice(0, 8);
  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="mt-3 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0aa64a] via-[#087f3c] to-[#056b31] p-6 text-white shadow-xl shadow-emerald-600/20 sm:p-10">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">Boutique à la Médina, Dakar</span>
            <h1 className="mt-4 text-4xl font-black leading-[1.02] sm:text-6xl">Votre prochain téléphone est ici.</h1>
            <p className="mt-3 max-w-md font-medium text-white/90">iPhone, Samsung et Pixel, scellés ou venant, vérifiés en boutique. Payez à la livraison, à Dakar et dans les régions.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-full bg-white px-6 py-3 font-black text-[#0a4d2e]">Voir les téléphones</Link>
              <Link href="/exchange" className="rounded-full border-2 border-white px-6 py-3 font-black text-white">Échanger le mien</Link>
            </div>
          </div>
          {hero ? (
          <Link href={`/products/${hero.slug}`} className="rounded-[1.6rem] bg-white/10 p-4">
            <ProductImage product={hero} className="mx-auto h-64 w-full sm:h-80" />
            <p className="mt-2 text-center font-black">{hero.name} · dès {formatFCFA(minPrice(hero))}</p>
          </Link>
          ) : (
          <div className="rounded-[1.6rem] bg-white/10 p-4 text-center font-bold">{loading ? 'Chargement des téléphones…' : 'Catalogue bientôt disponible.'}</div>
          )}
        </div>
      </section>
      <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {([
          [Truck, 'Livraison 24h', 'Dakar et régions'],
          [Banknote, 'Paiement à la livraison', 'Wave, Orange Money, espèces'],
          [ShieldCheck, 'Garantie 1 mois', 'Facture à chaque achat'],
          [MessageCircle, 'Réponse WhatsApp', '78 139 58 93'],
        ] as const).map(([Icon, t, s]) => (
          <div key={t} className="rounded-[1.4rem] bg-[#e8f5ec] p-4">
            <Icon className="h-6 w-6 text-[#087f3c]" />
            <p className="mt-2 font-black text-[#0a4d2e]">{t}</p>
            <p className="text-sm font-medium text-[#46624f]">{s}</p>
          </div>
        ))}
      </section>
      <section className="mt-10">
        <h2 className="text-3xl font-black text-[#0a4d2e] sm:text-4xl">Nos rayons</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {([
            ['iphone', 'iphone-18-pro-max', 'from-[#d9f2e2] to-[#a7e3bc]'],
            ['samsung', 'galaxy-s26-ultra', 'from-[#e3f0ff] to-[#bcd8ff]'],
            ['pixel', 'pixel-10-pro', 'from-[#fff3d6] to-[#ffe1a1]'],
            ['accessoires', 'airpods-pro-2', 'from-[#ffe9f2] to-[#ffc9dd]'],
          ] as const).map(([cat, slug, grad]) => {
            const rep = CATALOG.find(p => p.slug === slug) || CATALOG.find(p => p.category === cat);
            return (
              <Link key={cat} href={`/products?cat=${cat}`} className={`group overflow-hidden rounded-[1.6rem] bg-gradient-to-br ${grad} p-4 shadow-sm transition hover:shadow-md`}>
                {rep ? <ProductImage product={rep} className="mx-auto h-32 w-full transition duration-300 group-hover:scale-105 sm:h-40" /> : <div className="h-32 sm:h-40" />}
                <p className="mt-3 text-lg font-black text-[#0a4d2e]">{CATEGORY_LABELS[cat]}</p>
                <p className="text-sm font-bold text-[#46624f]">{CATALOG.filter(p => p.category === cat).length} modèles · Voir →</p>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="mt-10">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-3xl font-black text-[#0a4d2e] sm:text-4xl">Nos iPhone.</h2>
          <Link href="/products?cat=iphone" className="shrink-0 rounded-full bg-[#087f3c] px-4 py-2 text-sm font-bold text-white">Tout voir</Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {iphones.map(p => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
      <section className="mt-10 rounded-[2rem] bg-gradient-to-br from-[#087f3c] to-[#0aa64a] p-6 text-white shadow-xl shadow-emerald-600/20 sm:p-10">
        <Repeat className="h-8 w-8 text-[#f5b301]" />
        <h2 className="mt-3 text-3xl font-black sm:text-4xl">Votre téléphone vaut de l’argent.</h2>
        <p className="mt-2 max-w-lg font-medium text-white/85">Estimez la reprise de votre ancien téléphone et payez seulement la différence pour le nouveau.</p>
        <Link href="/exchange" className="mt-5 inline-block rounded-full bg-[#f5b301] px-6 py-3 font-black text-[#0a4d2e]">Estimer mon téléphone</Link>
      </section>
      <section className="mt-10">
        <h2 className="text-3xl font-black text-[#0a4d2e] sm:text-4xl">Par budget.</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {budgets.map(b => <Link key={b.label} href={b.href} className="rounded-full border-2 border-[#087f3c] px-5 py-2.5 font-bold text-[#0a4d2e] hover:bg-[#e8f5ec]">{b.label}</Link>)}
        </div>
      </section>
      <section id="infos" className="mt-10 scroll-mt-40">
        <h2 className="text-3xl font-black text-[#0a4d2e] sm:text-4xl">Comment ça marche</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {['Choisissez votre téléphone et sa capacité.', 'Passez votre commande et remplissez vos informations, on confirme ensemble sur WhatsApp.', 'Payez à la livraison : Wave, Orange Money ou espèces.', 'Recevez votre facture et la garantie 1 mois.'].map((s, i) => (
            <li key={s} className="rounded-[1.4rem] bg-[#e8f5ec] p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#087f3c] font-black text-white">{i + 1}</span>
              <p className="mt-2 font-bold text-[#0a4d2e]">{s}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[['Fatou, Médina', 'iPhone reçu le jour même, payé à la livraison.'], ['Moussa, Rufisque', 'Mon ancien téléphone a été repris, j’ai payé la différence.'], ['Aïcha, Parcelles', 'Téléphone vérifié devant moi en boutique, avec facture.']].map(([n, t]) => (
            <figure key={n} className="rounded-[1.4rem] border border-[#cfe6d6] bg-white p-4">
              <span className="flex items-center justify-between"><AnimatedStars /><BadgeCheck className="h-5 w-5 text-[#087f3c]" /></span>
              <blockquote className="mt-2 font-medium text-[#0a4d2e]">« {t} »</blockquote>
              <figcaption className="mt-1 text-sm font-bold text-[#46624f]">{n}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-3xl font-black text-[#0a4d2e] sm:text-4xl">Questions fréquentes</h2>
        <div className="mt-4 space-y-2">
          {faq.map(([q, a]) => (
            <details key={q} className="rounded-[1.2rem] bg-[#e8f5ec] px-5 py-4">
              <summary className="cursor-pointer font-black text-[#0a4d2e]">{q}</summary>
              <p className="mt-2 font-medium text-[#46624f]">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
