'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Heart, Home, LayoutGrid, Plus, Repeat, ShoppingBag, Smartphone } from 'lucide-react';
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

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { addToCart } = useCart();
  const [fav, setFav] = useState(false);
  const first = product.variants.find(v => v.price) || product.variants[0];
  return (
    <article className="relative flex flex-col rounded-[1.6rem] bg-[#e8f5ec] p-3 shadow-sm">
      <span className="absolute left-3 top-3 z-10 rounded-full bg-[#087f3c] px-2.5 py-1 text-[11px] font-bold text-white">{product.condition}</span>
      <button aria-label="Favori" onClick={() => setFav(!fav)} className="absolute right-2.5 top-2.5 z-10 rounded-full bg-white p-2 shadow">
        <Heart className={`h-4 w-4 ${fav ? 'fill-red-500 text-red-500' : 'text-[#0a4d2e]'}`} />
      </button>
      <Link href={`/products/${product.slug}`} className="block pt-6">
        <ProductImage product={product} className="mx-auto h-36 w-full sm:h-44" />
        <h3 className="mt-2 text-[15px] font-extrabold leading-tight text-[#0a4d2e]">{product.name}</h3>
        <p className="text-xs font-medium text-[#46624f]">{product.condition} · {first.label}</p>
        <p className="mt-1 pr-11 text-base font-black sm:text-xl leading-tight text-[#0a4d2e] sm:text-xl">
          {product.variants.length > 1 ? 'dès ' : ''}{formatFCFA(minPrice(product))}
        </p>
      </Link>
      <button aria-label={`Ajouter ${product.name} au panier`}
        onClick={() => first.price && addToCart({ id: `${product.slug}-${first.label}`, productId: product.slug, name: `${product.name} (${product.condition})`, storage: first.label, price: first.price, quantity: 1, thumbnail: product.image })}
        className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#f5b301] text-[#0a4d2e] shadow transition hover:scale-105">
        <Plus className="h-5 w-5" strokeWidth={3} />
      </button>
    </article>
  );
}

export function BottomNav() {
  const path = usePathname();
  const { cart } = useCart();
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
          <Link key={href} href={href} className={`relative flex flex-col items-center rounded-full min-h-[44px] justify-center px-3 py-1.5 text-[10px] font-bold sm:px-4 ${active ? 'bg-[#087f3c] text-white' : 'text-[#46624f]'}`}>
            <Icon className="h-5 w-5" />{label}
            {href === '/cart' && count > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f5b301] px-1 text-[10px] font-black text-[#0a4d2e]">{count}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
