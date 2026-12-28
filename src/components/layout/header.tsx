'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const RAYONS = [
  { label: 'Boutique', href: '/products' },
  { label: 'iPhone', href: '/products?cat=iphone' },
  { label: 'Samsung', href: '/products?cat=samsung' },
  { label: 'Google Pixel', href: '/products?cat=pixel' },
  { label: 'Accessoires Apple', href: '/products?cat=accessoires' },
  { label: 'Livraison et garantie', href: '/#infos' },
  { label: 'Échanger mon téléphone', href: '/exchange' },
];

export function Header() {
  const router = useRouter();
  const { cart, badgePulse } = useCart();
  const [q, setQ] = useState('');
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 pt-2 sm:pt-3">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/logo-sakho-apple.png" alt="Logo Sakho Apple" className="h-11 w-11 shrink-0 rounded-full border border-[#cfe6d6] bg-white object-cover" />
            <span className="text-lg font-black leading-none text-[#0a4d2e]">Sakho<br />Apple</span>
          </Link>
          <Link href="/cart" aria-label="Panier" data-cart-target className="relative flex items-center gap-2 rounded-full bg-[#e8f5ec] px-4 py-2.5 font-bold text-[#0a4d2e]">
            <ShoppingBag className="h-5 w-5" />
            <span className="hidden sm:inline">Panier</span>
            {count > 0 && <span key={badgePulse} className={`flex h-5 min-w-5 items-center justify-center rounded-full bg-[#087f3c] px-1 text-xs font-black text-white ${badgePulse ? 'animate-badgepop' : ''}`}>{count}</span>}
          </Link>
        </div>
        <form className="mt-2 flex items-center gap-2 rounded-full bg-[#eef7f0] px-4 py-2.5 sm:mt-3 sm:py-3"
          onSubmit={e => { e.preventDefault(); router.push(`/products?q=${encodeURIComponent(q)}`); }}>
          <Search className="h-5 w-5 shrink-0 text-[#46624f]" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="iPhone 17 Pro, Galaxy, 256 Go…"
            className="w-full bg-transparent text-[15px] font-medium text-[#0a4d2e] outline-none placeholder:text-[#46624f]" />
        </form>
        <nav className="mt-2 flex gap-1 overflow-x-auto sm:mt-3 rounded-[1.4rem] bg-[#087f3c] p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-black sm:px-4 sm:py-2 text-[#0a4d2e]"><Menu className="h-4 w-4" />Rayons</span>
          {RAYONS.map(r => (
            <Link key={r.href + r.label} href={r.href} className="shrink-0 rounded-full px-3.5 py-1.5 text-sm font-bold text-white sm:px-4 sm:py-2 hover:bg-white/15">{r.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
