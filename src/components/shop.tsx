'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Heart, Home, LayoutGrid, Plus, Repeat, ShoppingBag, Smartphone, Star } from 'lucide-react';
import { CatalogProduct, formatFCFA, minPrice } from '@/lib/catalog-voulani';
import { useCart } from '@/context/CartContext';

/** Photo détourée automatiquement (fond transparent) via Cloudinary, repli sur l'originale. */
export function transparentUrl(url: string, width = 700) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  if (url.includes('e_background_removal')) return url;
  return url.replace('/upload/', `/upload/e_background_removal,f_png,w_${width},c_limit/`);
}

export function ProductImage({ product, className = '' }: { product: CatalogProduct; className?: string }) {
  const [src, setSrc] = useState(product.image ? transparentUrl(product.image) : '');
  useEffect(() => { setSrc(product.image ? transparentUrl(product.image) : ''); }, [product.image]);
  if (!product.image) {
    return (
      <div className={`flex items-center justify-center ${className}`} aria-label={product.name}>
        <div className="flex h-28 w-14 flex-col items-center justify-center rounded-[1.1rem] border-4 border-[#0a4d2e]/70 bg-white/70 shadow-inner">
          <Smartphone className="h-8 w-8 text-[#087f3c]" />
        </div>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={product.name} loading="lazy" onError={() => src !== product.image && setSrc(product.image)}
      className={`object-contain drop-shadow-xl ${className}`} />
  );
}


/** Favoris sauvegardés sur l'appareil du client. */
const FAV_KEY = 'sakho-favoris';
export function useFavorites() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    const read = () => { try { setFavs(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')); } catch { setFavs([]); } };
    read();
    window.addEventListener('sakho-favoris-change', read);
    return () => window.removeEventListener('sakho-favoris-change', read);
  }, []);
  const toggle = useCallback((slug: string) => {
    setFavs(prev => {
      const next = prev.includes(slug) ? prev.filter(f => f !== slug) : [...prev, slug];
      try { localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch { /* stockage plein : on garde l'état local */ }
      window.dispatchEvent(new Event('sakho-favoris-change'));
      return next;
    });
  }, []);
  return { favs, toggle, isFav: (slug: string) => favs.includes(slug) };
}

export function FavButton({ slug, className = '' }: { slug: string; className?: string }) {
  const { isFav, toggle } = useFavorites();
  const [beat, setBeat] = useState(0);
  const active = isFav(slug);
  return (
    <button type="button" aria-label={active ? 'Retirer des favoris' : 'Ajouter aux favoris'} aria-pressed={active}
      onClick={e => { e.preventDefault(); e.stopPropagation(); toggle(slug); setBeat(b => b + 1); }}
      className={`flex h-11 w-11 items-center justify-center rounded-full bg-white shadow ${className}`}>
      <Heart key={beat} className={`h-5 w-5 ${active ? 'fill-rose-500 text-rose-500' : 'text-[#0a4d2e]'} ${beat ? 'animate-heartbeat' : ''}`} />
    </button>
  );
}

/** Date de livraison estimée précise, heure de Dakar. Commande avant 17h : demain, sinon après-demain. */
export function deliveryEstimate(): { label: string; date: string } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Dakar', hour: 'numeric', hour12: false }).formatToParts(now);
  const hour = Number(parts.find(x => x.type === 'hour')?.value ?? 12);
  const days = hour < 17 ? 1 : 2;
  const d = new Date(now.getTime() + days * 86400000);
  const date = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Dakar', weekday: 'long', day: 'numeric', month: 'long' }).format(d);
  return { label: days === 1 ? 'demain' : 'après-demain', date };
}

export function DeliveryDateLine({ className = '' }: { className?: string }) {
  const [est, setEst] = useState<{ label: string; date: string } | null>(null);
  useEffect(() => { setEst(deliveryEstimate()); }, []);
  if (!est) return null;
  return <span className={className}>Commandez aujourd&apos;hui, livraison estimée <strong>{est.label}, {est.date}</strong> à Dakar.</span>;
}

/** Étoiles qui se remplissent une à une quand l'avis apparaît à l'écran. */
export function AnimatedStars() {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); obs.disconnect(); } }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <span ref={ref} className="flex gap-0.5" aria-label="5 étoiles sur 5">
      {[0, 1, 2, 3, 4].map(i => (
        <Star key={i} className={`h-4 w-4 text-[#f5b301] ${seen ? 'animate-starfill fill-[#f5b301]' : 'fill-transparent'}`}
          style={seen ? { animationDelay: `${i * 130}ms` } : undefined} />
      ))}
    </span>
  );
}

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { addWithFeedback } = useCart();
  const first = product.variants.find(v => v.price) || product.variants[0];
  return (
    <article className="relative flex flex-col rounded-[1.6rem] bg-[#e8f5ec] p-3 shadow-sm">
      <span className="absolute left-3 top-3 z-10 rounded-full bg-[#087f3c] px-2.5 py-1 text-[11px] font-bold text-white">{product.condition}</span>
      <FavButton slug={product.slug} className="absolute right-2 top-2 z-10" />
      <Link href={`/products/${product.slug}`} className="block pt-6">
        <ProductImage product={product} className="mx-auto h-36 w-full sm:h-44" />
        <h3 className="mt-2 text-[15px] font-extrabold leading-tight text-[#0a4d2e]">{product.name}</h3>
        <p className="text-xs font-medium text-[#46624f]">{product.condition} · {first.label}</p>
        <p className="mt-1 pr-11 text-base font-black sm:text-xl leading-tight text-[#0a4d2e] sm:text-xl">
          {product.variants.length > 1 ? 'dès ' : ''}{formatFCFA(minPrice(product))}
        </p>
      </Link>
      <button aria-label={`Ajouter ${product.name} au panier`}
        onClick={e => { if (!first.price) return; const card = (e.currentTarget as HTMLElement).closest('article'); const img = card?.querySelector('img') as HTMLElement | null; addWithFeedback({ id: `${product.slug}-${first.label}`, productId: product.slug, name: `${product.name} (${product.condition})`, storage: first.label, price: first.price, quantity: 1, thumbnail: product.image }, img); }}
        className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#f5b301] text-[#0a4d2e] shadow transition hover:scale-105">
        <Plus className="h-5 w-5" strokeWidth={3} />
      </button>
    </article>
  );
}

export function BottomNav() {
  const path = usePathname();
  const { cart, badgePulse } = useCart();
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const items = [
    { href: '/', label: 'Accueil', Icon: Home },
    { href: '/products', label: 'Boutique', Icon: LayoutGrid },
    { href: '/exchange', label: 'Échanger', Icon: Repeat },
    { href: '/cart', label: 'Panier', Icon: ShoppingBag },
  ];
  return (
    <nav className="fixed bottom-3 left-1/2 z-50 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-0.5 rounded-full sm:gap-1 bg-white/95 p-1.5 shadow-2xl ring-1 ring-[#cfe6d6] backdrop-blur md:hidden">
      {items.map(({ href, label, Icon }) => {
        const active = href === '/' ? path === '/' : path.startsWith(href);
        return (
          <Link key={href} href={href} {...(href === '/cart' ? { 'data-cart-target': true } : {})} className={`relative flex flex-col items-center rounded-full min-h-[44px] justify-center px-3 py-1.5 text-[10px] font-bold sm:px-4 ${active ? 'bg-[#087f3c] text-white' : 'text-[#46624f]'}`}>
            <Icon className="h-5 w-5" />{label}
            {href === '/cart' && count > 0 && <span key={badgePulse} className={`absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f5b301] px-1 text-[10px] font-black text-[#0a4d2e] ${badgePulse ? 'animate-badgepop' : ''}`}>{count}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
