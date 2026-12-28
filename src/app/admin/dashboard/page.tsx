'use client';

import Link from 'next/link';
import { Loader2, Package, Plus, Repeat, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Tableau de bord simplifié : l'essentiel en un coup d'œil, gros boutons tactiles.
export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [activeProducts, setActiveProducts] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubOrders = onSnapshot(
      query(collection(db, 'orders'), orderBy('date', 'desc')),
      (snap) => {
        setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        setIsLoading(false);
      },
      () => setIsLoading(false),
    );
    const unsubProducts = onSnapshot(
      query(collection(db, 'products'), where('status', '==', 'active')),
      (snap) => setActiveProducts(snap.size),
      () => setActiveProducts(null),
    );
    return () => { unsubOrders(); unsubProducts(); };
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-[60vh] w-full items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-[#087f3c]" />
      </div>
    );
  }

  const now = new Date();
  const sameDay = (d: Date) => d.toDateString() === now.toDateString();
  const sameMonth = (d: Date) => d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  const orderDate = (o: any) => o.date?.seconds ? new Date(o.date.seconds * 1000) : null;

  const pending = orders.filter(o => !o.status || o.status === 'En attente').length;
  const revenueToday = orders.reduce((s, o) => { const d = orderDate(o); return d && sameDay(d) ? s + (o.total || 0) : s; }, 0);
  const revenueMonth = orders.reduce((s, o) => { const d = orderDate(o); return d && sameMonth(d) ? s + (o.total || 0) : s; }, 0);
  const fmt = (n: number) => `${n.toLocaleString('fr-FR')} FCFA`;

  const stats = [
    { label: 'Commandes en attente', value: String(pending), href: '/admin/orders' },
    { label: "Ventes aujourd'hui", value: fmt(revenueToday), href: '/admin/orders' },
    { label: 'Ventes ce mois', value: fmt(revenueMonth), href: '/admin/orders' },
    { label: 'Produits en vente', value: activeProducts === null ? '—' : String(activeProducts), href: '/admin/products' },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6 overflow-x-clip">
      <h1 className="text-3xl font-black text-[#0a4d2e]">Tableau de bord</h1>

      <div className="grid grid-cols-2 gap-3">
        {stats.map(s => (
          <Link key={s.label} href={s.href} className="rounded-[1.4rem] bg-[#e8f5ec] p-4">
            <p className="text-sm font-bold text-[#46624f]">{s.label}</p>
            <p className="mt-1 break-words text-2xl font-black text-[#0a4d2e]">{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Link href="/admin/products/new" className="flex min-h-[64px] items-center justify-center gap-2 rounded-full bg-[#087f3c] px-5 text-base font-black text-white">
          <Plus className="h-6 w-6" /> Ajouter un produit
        </Link>
        <Link href="/admin/orders" className="flex min-h-[64px] items-center justify-center gap-2 rounded-full bg-[#f5b301] px-5 text-base font-black text-[#0a4d2e]">
          <ShoppingCart className="h-6 w-6" /> Voir les commandes
        </Link>
        <Link href="/admin/exchanges" className="flex min-h-[64px] items-center justify-center gap-2 rounded-full border-2 border-[#087f3c] px-5 text-base font-black text-[#0a4d2e]">
          <Repeat className="h-6 w-6" /> Demandes d’échange
        </Link>
      </div>

      <section className="rounded-[1.4rem] border border-[#cfe6d6] bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-black text-[#0a4d2e]">Dernières commandes</h2>
          <Link href="/admin/orders" className="shrink-0 text-sm font-bold text-[#087f3c]">Tout voir →</Link>
        </div>
        {orders.length === 0 ? (
          <p className="mt-3 text-[#46624f]">Aucune commande pour le moment.</p>
        ) : (
          <ul className="mt-3 divide-y divide-[#e8f5ec]">
            {orders.slice(0, 5).map(o => (
              <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-bold text-[#0a4d2e]">{o.customerName || 'Client'}</p>
                  <p className="text-sm text-[#46624f]">{o.status || 'En attente'}</p>
                </div>
                <p className="shrink-0 font-black text-[#0a4d2e]">{o.totalFormatted || fmt(o.total || 0)}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Link href="/admin/products" className="flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-[#e8f5ec] px-5 font-black text-[#0a4d2e]">
        <Package className="h-5 w-5" /> Gérer mes produits
      </Link>
    </div>
  );
}
