'use client';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { WHATSAPP_NUMBER, formatFCFA } from '@/lib/catalog-voulani';
import { transparentUrl } from '@/components/shop';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const message = ['Bonjour Sakho Apple ! Je souhaite commander :',
    ...cart.map(i => `- ${i.name} · ${i.storage} × ${i.quantity} = ${formatFCFA(i.price * i.quantity)}`),
    `Sous-total : ${formatFCFA(cartTotal)}`,
    'Livraison à confirmer. Merci !'].join('\n');
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6">
      <h1 className="text-4xl font-black text-[#0a2e12]">Mon panier</h1>
      {cart.length === 0 ? (
        <div className="mt-8 rounded-[1.8rem] bg-[#eaf6e9] p-10 text-center">
          <ShoppingBag className="mx-auto h-14 w-14 text-[#0b7a00]" />
          <p className="mt-3 text-xl font-black text-[#0a2e12]">Votre panier est vide.</p>
          <Link href="/products" className="mt-4 inline-block rounded-full bg-[#0b7a00] px-6 py-3 font-black text-white">Voir les téléphones</Link>
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-3">
            {cart.map(item => (
              <div key={item.id} className="flex gap-3 rounded-[1.5rem] bg-[#eaf6e9] p-3">
                {item.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={transparentUrl(item.thumbnail, 300)} alt={item.name} className="h-20 w-20 shrink-0 rounded-2xl object-contain"
                    onError={e => { (e.target as HTMLImageElement).src = item.thumbnail; }} />
                ) : <div className="h-20 w-20 shrink-0 rounded-2xl bg-white" />}
                <div className="min-w-0 flex-1">
                  <p className="font-black text-[#0a2e12]">{item.name}</p>
                  <p className="text-sm font-medium text-[#4a5d4e]">{item.storage}</p>
                  <p className="font-black text-[#0a2e12]">{formatFCFA(item.price * item.quantity)}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <button aria-label="Diminuer" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="rounded-full bg-white p-1.5 shadow"><Minus className="h-4 w-4" /></button>
                    <span className="font-black">{item.quantity}</span>
                    <button aria-label="Augmenter" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="rounded-full bg-white p-1.5 shadow"><Plus className="h-4 w-4" /></button>
                  </div>
                </div>
                <button aria-label="Retirer" onClick={() => removeFromCart(item.id)} className="self-start rounded-full bg-white p-2 shadow"><Trash2 className="h-4 w-4 text-red-600" /></button>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[1.5rem] border border-[#d9e8d7] bg-white p-5">
            <div className="flex justify-between font-bold text-[#4a5d4e]"><span>Sous-total</span><span>{formatFCFA(cartTotal)}</span></div>
            <p className="mt-1 text-sm font-medium text-[#4a5d4e]">Livraison confirmée sur WhatsApp. Paiement à la livraison : Wave, Orange Money ou espèces.</p>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"
              className="mt-4 block rounded-full bg-[#0b7a00] py-3.5 text-center font-black text-white">Commander sur WhatsApp</a>
          </div>
        </>
      )}
    </div>
  );
}
