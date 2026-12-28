'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatFCFA } from '@/lib/catalog-voulani';
import { DeliveryDateLine, transparentUrl } from '@/components/shop';

/** Panier qui glisse depuis le côté après un ajout. */
export function CartDrawer() {
  const { cart, cartTotal, drawerOpen, closeDrawer, removeFromCart, updateQuantity } = useCart();
  const path = usePathname();
  const count = cart.reduce((s, i) => s + i.quantity, 0);

  useEffect(() => { closeDrawer(); }, [path]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeDrawer(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [drawerOpen, closeDrawer]);

  return (
    <div className={`fixed inset-0 z-[70] ${drawerOpen ? '' : 'pointer-events-none'}`} aria-hidden={!drawerOpen}>
      <button aria-label="Fermer le panier" tabIndex={drawerOpen ? 0 : -1} onClick={closeDrawer}
        className={`absolute inset-0 h-full w-full bg-[#0a4d2e]/45 transition-opacity duration-300 ${drawerOpen ? 'opacity-100' : 'opacity-0'}`} />
      <aside role="dialog" aria-label="Votre panier"
        className={`absolute right-0 top-0 flex h-full w-[min(92vw,24rem)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between gap-3 bg-[#e8f5ec] px-5 py-4">
          <p className="flex items-center gap-2 text-lg font-black text-[#0a4d2e]">
            <ShoppingBag className="h-5 w-5 text-[#087f3c]" />
            Votre panier{count > 0 ? ` (${count})` : ''}
          </p>
          <button aria-label="Fermer" onClick={closeDrawer}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a4d2e] shadow">
            <X className="h-5 w-5" strokeWidth={3} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="h-12 w-12 text-[#087f3c]" />
            <p className="font-black text-[#0a4d2e]">Votre panier est vide.</p>
            <button onClick={closeDrawer} className="rounded-full bg-[#087f3c] px-6 py-3 font-black text-white">Voir les téléphones</button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3 rounded-[1.4rem] bg-[#e8f5ec] p-3">
                  {item.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={transparentUrl(item.thumbnail, 300)} alt={item.name} className="h-16 w-16 shrink-0 rounded-2xl object-contain"
                      onError={e => { (e.target as HTMLImageElement).src = item.thumbnail; }} />
                  ) : <div className="h-16 w-16 shrink-0 rounded-2xl bg-white" />}
                  <div className="min-w-0 flex-1">
                    <p className="font-black leading-tight text-[#0a4d2e]">{item.name}</p>
                    <p className="text-sm font-medium text-[#46624f]">{item.storage}</p>
                    <p className="font-black text-[#0a4d2e]">{formatFCFA(item.price * item.quantity)}</p>
                    <div className="mt-1.5 flex items-center gap-2.5">
                      <button aria-label="Diminuer" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#087f3c] bg-white text-[#087f3c] shadow"><Minus className="h-5 w-5" strokeWidth={3} /></button>
                      <span className="min-w-6 text-center text-lg font-black text-[#0a4d2e]">{item.quantity}</span>
                      <button aria-label="Augmenter" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#087f3c] bg-white text-[#087f3c] shadow"><Plus className="h-5 w-5" strokeWidth={3} /></button>
                    </div>
                  </div>
                  <button aria-label="Retirer" onClick={() => removeFromCart(item.id)} className="flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-full border-2 border-[#f3c2c2] bg-white shadow"><Trash2 className="h-5 w-5 text-red-600" /></button>
                </div>
              ))}
            </div>
            <div className="border-t border-[#cfe6d6] bg-white px-5 pb-6 pt-4">
              <div className="flex justify-between text-lg font-black text-[#0a4d2e]"><span>Sous-total</span><span>{formatFCFA(cartTotal)}</span></div>
              <p className="mt-1 flex items-start gap-1.5 text-sm font-medium text-[#46624f]">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#087f3c]" />
                <DeliveryDateLine />
              </p>
              <p className="text-sm font-medium text-[#46624f]">Paiement à la livraison : Wave, Orange Money ou espèces.</p>
              <Link href="/cart" onClick={closeDrawer} className="mt-4 block rounded-full bg-[#087f3c] py-4 text-center text-lg font-black text-white">Commander</Link>
              <button onClick={closeDrawer} className="mt-2 block w-full rounded-full border-2 border-[#087f3c] bg-white py-3.5 font-black text-[#0a4d2e]">Continuer mes achats</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
