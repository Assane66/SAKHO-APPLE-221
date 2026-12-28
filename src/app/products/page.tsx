'use client';
import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CATEGORY_LABELS, CatalogProduct, minPrice } from '@/lib/catalog-voulani';
import { useCatalog } from '@/lib/use-catalog';
import { ProductCard, useFavorites } from '@/components/shop';
import { Heart } from 'lucide-react';

function Boutique() {
  const { products: CATALOG, loading } = useCatalog();
  const params = useSearchParams();
  const [cat, setCat] = useState(params.get('cat') || 'tout');
  const [cond, setCond] = useState('tout');
  const [sort, setSort] = useState('selection');
  const [visible, setVisible] = useState(12);
  const [favOnly, setFavOnly] = useState(params.get('fav') === '1');
  const { favs } = useFavorites();
  const q = (params.get('q') || '').toLowerCase();
  const min = Number(params.get('min') || 0);
  const max = Number(params.get('max') || Infinity);
  const list = useMemo(() => {
    let l = CATALOG.filter(p =>
      (!favOnly || favs.includes(p.slug)) &&
      (cat === 'tout' || p.category === cat) &&
      (cond === 'tout' || p.condition === cond) &&
      (!q || `${p.name} ${p.variants.map(v => v.label).join(' ')}`.toLowerCase().includes(q)) &&
      minPrice(p) >= min && minPrice(p) <= max);
    if (sort === 'croissant') l = [...l].sort((a, b) => minPrice(a) - minPrice(b));
    if (sort === 'decroissant') l = [...l].sort((a, b) => minPrice(b) - minPrice(a));
    return l;
  }, [CATALOG, cat, cond, sort, q, min, max, favOnly, favs]);
  const title = favOnly ? 'Mes favoris' : cat === 'tout' ? 'Tous les téléphones' : CATEGORY_LABELS[cat as CatalogProduct['category']] || 'Boutique';
  const chip = (active: boolean) => `shrink-0 rounded-full px-4 py-2 text-sm font-bold ${active ? 'bg-[#087f3c] text-white' : 'border-2 border-[#087f3c] text-[#0a4d2e]'}`;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6">
      <h1 className="text-4xl font-black text-[#0a4d2e] sm:text-5xl">{title}</h1>
      <p className="mt-1 font-bold text-[#087f3c]">{list.length} modèle{list.length > 1 ? 's' : ''}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <select aria-label="État" value={cond} onChange={e => setCond(e.target.value)} className="rounded-full border-2 border-[#087f3c] bg-white px-4 py-2 text-sm font-bold text-[#0a4d2e]">
          <option value="tout">Filtrer : tous les états</option><option>Scellé</option><option>Venant</option>
        </select>
        <select aria-label="Tri" value={sort} onChange={e => setSort(e.target.value)} className="rounded-full border-2 border-[#087f3c] bg-white px-4 py-2 text-sm font-bold text-[#0a4d2e]">
          <option value="selection">Notre sélection</option>
          <option value="croissant">Prix croissant</option>
          <option value="decroissant">Prix décroissant</option>
        </select>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button className={chip(cat === 'tout' && !favOnly)} onClick={() => { setCat('tout'); setFavOnly(false); setVisible(12); }}>Tout</button>
        <button className={`${chip(favOnly)} flex items-center gap-1.5`} onClick={() => { setFavOnly(f => !f); setVisible(12); }}>
          <Heart className={`h-4 w-4 ${favOnly ? 'fill-white' : 'fill-rose-500 text-rose-500'}`} />Mes favoris{favs.length ? ` (${favs.length})` : ''}
        </button>
        {(Object.keys(CATEGORY_LABELS) as (keyof typeof CATEGORY_LABELS)[]).map(c => (
          <button key={c} className={chip(cat === c)} onClick={() => { setCat(c); setVisible(12); }}>{CATEGORY_LABELS[c]}</button>
        ))}
      </div>
      {loading ? (
        <p className="mt-10 text-center font-bold text-[#46624f]">Chargement des modèles…</p>
      ) : list.length === 0 ? (
        <div className="mt-10 rounded-[1.6rem] bg-[#e8f5ec] p-8 text-center">
          <p className="font-black text-[#0a4d2e]">{favOnly && favs.length === 0 ? 'Aucun favori pour le moment. Touchez le cœur sur un téléphone pour le garder ici.' : 'Aucun modèle ne correspond.'}</p>
          <button onClick={() => { setCat('tout'); setCond('tout'); setFavOnly(false); }} className="mt-3 rounded-full bg-[#087f3c] px-5 py-2.5 font-bold text-white">Effacer les filtres</button>
        </div>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {list.slice(0, visible).map(p => <ProductCard key={p.slug} product={p} />)}
          </div>
          {visible < list.length && (
            <button onClick={() => setVisible(v => v + 12)} className="mx-auto mt-6 block rounded-full bg-[#087f3c] px-6 py-3 font-black text-white">Voir plus de modèles</button>
          )}
        </>
      )}
    </div>
  );
}
export default function ProductsPage() { return <Suspense><Boutique /></Suspense>; }
