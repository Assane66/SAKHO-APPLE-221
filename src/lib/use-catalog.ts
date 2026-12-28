'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { CatalogProduct, Condition } from '@/lib/catalog-voulani';

const CATS = ['iphone', 'samsung', 'pixel', 'accessoires'] as const;
type Cat = typeof CATS[number];

function inferCategory(data: any): Cat {
  if (CATS.includes(data.categoryId)) return data.categoryId;
  const n = `${data.name || ''} ${data.categoryName || ''}`.toLowerCase();
  if (n.includes('galaxy') || n.includes('samsung')) return 'samsung';
  if (n.includes('pixel')) return 'pixel';
  if (n.includes('airpods') || n.includes('watch')) return 'accessoires';
  return 'iphone';
}

/** Catalogue public lu en direct dans Firestore (produits actifs uniquement). */
export function useCatalog() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getDocs(query(collection(db, 'products'), where('status', '==', 'active')))
      .then(snap => {
        if (cancelled) return;
        const list = snap.docs.map(d => {
          const data: any = d.data();
          const variants = (Array.isArray(data.variants) ? data.variants : [])
            .map((v: any) => ({
              label: String(v.label || v.storage || 'Standard'),
              price: typeof v.price === 'number' ? v.price : null,
            }))
            .filter((v: any) => v.label);
          return {
            name: String(data.name || ''),
            slug: String(data.slug || d.id),
            category: inferCategory(data),
            condition: (['Scellé', 'Venant', '2ème main'].includes(data.condition) ? data.condition : 'Venant') as Condition,
            variants: variants.length ? variants : [{ label: 'Standard', price: typeof data.price === 'number' ? data.price : null }],
            image: String(data.thumbnail || data.image || ''),
            stockNote: String(data.stockNote || 'En stock'),
            sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 999,
          } as CatalogProduct & { sortOrder: number };
        }).filter(p => p.name && p.variants.some(v => v.price));
        list.sort((a: any, b: any) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
        setProducts(list);
      })
      .catch(() => { if (!cancelled) setError(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { products, loading, error };
}
