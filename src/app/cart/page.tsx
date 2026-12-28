'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Minus, Plus, ShoppingBag, Store, Trash2, Truck } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useCart } from '@/context/CartContext';
import { WHATSAPP_NUMBER, formatFCFA } from '@/lib/catalog-voulani';
import { DeliveryDateLine, transparentUrl } from '@/components/shop';

const inputCls = 'w-full rounded-2xl border-2 border-[#b9dcc4] bg-white px-4 py-3.5 text-base font-semibold text-[#0a4d2e] outline-none placeholder:font-medium placeholder:text-[#7a9482] focus:border-[#087f3c]';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [doneUrl, setDoneUrl] = useState('');

  const whatsappMessage = () => [
    'Bonjour Sakho Apple ! Je viens de commander sur le site :',
    ...cart.map(i => `- ${i.name} · ${i.storage} × ${i.quantity} = ${formatFCFA(i.price * i.quantity)}`),
    `Sous-total : ${formatFCFA(cartTotal)}`,
    method === 'delivery' ? 'Livraison à domicile (frais à confirmer).' : 'Je récupère à la boutique (Medina Rue 37 angle 20, Dakar).',
    `Nom : ${name.trim()}`,
    `Téléphone : ${phone.trim()}`,
    ...(method === 'delivery' ? [`Adresse : ${address.trim()}`] : []),
    'Paiement à la livraison. Merci !',
  ].join('\n');
  const whatsappUrl = () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage())}`;

  async function submit() {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = 'Écrivez votre prénom et votre nom.';
    const digits = phone.replace(/\D/g, '').replace(/^221/, '');
    if (!/^(70|75|76|77|78)\d{7}$/.test(digits)) e.phone = 'Numéro invalide. Exemple : 77 123 45 67.';
    if (method === 'delivery' && address.trim().length < 5) e.address = 'Écrivez votre adresse de livraison (quartier, rue…).';
    setErrors(e);
    if (Object.keys(e).length) return;
    setSending(true);
    setSaveFailed(false);
    try {
      await addDoc(collection(db, 'orders'), {
        customerName: name.trim(),
        customerPhone: phone.trim(),
        customerAddress: method === 'delivery' ? address.trim() : 'Récupération à la boutique',
        deliveryMethod: method === 'delivery' ? 'Livraison à domicile (frais à confirmer sur WhatsApp)' : 'Récupérer à la boutique',
        deliveryFee: 0,
        subTotal: cartTotal,
        total: cartTotal,
        totalFormatted: formatFCFA(cartTotal),
        status: 'En attente',
        createdAt: serverTimestamp(),
        date: serverTimestamp(),
        items: cart.map(i => ({ id: i.id, name: i.name, storage: i.storage, price: i.price, quantity: i.quantity, thumbnail: i.thumbnail || '' })),
      });
    } catch {
      setSending(false);
      setSaveFailed(true);
      return;
    }
    const url = whatsappUrl();
    setDoneUrl(url);
    setDone(true);
    setSending(false);
    clearCart();
    window.open(url, '_blank');
  }

  if (done) return (
    <div className="mx-auto max-w-2xl px-4 pt-10">
      <div className="rounded-[1.8rem] bg-[#e8f5ec] p-10 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-[#087f3c]" />
        <p className="mt-3 text-2xl font-black text-[#0a4d2e]">Commande reçue, merci !</p>
        <p className="mt-2 font-medium text-[#46624f]">Votre commande est enregistrée chez Sakho Apple. WhatsApp s'est ouvert : appuyez sur « Envoyer » pour nous prévenir tout de suite. Paiement à la livraison : Wave, Orange Money ou espèces.</p>
        {doneUrl && <a href={doneUrl} target="_blank" rel="noopener noreferrer" className="mt-5 block rounded-full bg-[#087f3c] px-6 py-4 text-lg font-black text-white">Envoyer ma commande sur WhatsApp</a>}
        <Link href="/products" className="mt-3 inline-block rounded-full bg-white px-6 py-3 font-black text-[#087f3c] ring-2 ring-[#087f3c]">Continuer mes achats</Link>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6">
      <h1 className="text-4xl font-black text-[#0a4d2e]">Mon panier</h1>
      {cart.length === 0 ? (
        <div className="mt-8 rounded-[1.8rem] bg-[#e8f5ec] p-10 text-center">
          <ShoppingBag className="mx-auto h-14 w-14 text-[#087f3c]" />
          <p className="mt-3 text-xl font-black text-[#0a4d2e]">Votre panier est vide.</p>
          <Link href="/products" className="mt-4 inline-block rounded-full bg-[#087f3c] px-6 py-3 font-black text-white">Voir les téléphones</Link>
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-3">
            {cart.map(item => (
              <div key={item.id} className="flex gap-3 rounded-[1.5rem] bg-[#e8f5ec] p-3">
                {item.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={transparentUrl(item.thumbnail, 300)} alt={item.name} className="h-20 w-20 shrink-0 rounded-2xl object-contain"
                    onError={e => { (e.target as HTMLImageElement).src = item.thumbnail; }} />
                ) : <div className="h-20 w-20 shrink-0 rounded-2xl bg-white" />}
                <div className="min-w-0 flex-1">
                  <p className="font-black text-[#0a4d2e]">{item.name}</p>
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

          <div className="mt-6 rounded-[1.5rem] border border-[#cfe6d6] bg-white p-5">
            <h2 className="text-xl font-black text-[#0a4d2e]">Vos informations</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="nom" className="mb-1.5 block font-bold text-[#0a4d2e]">Prénom et nom</label>
                <input id="nom" value={name} onChange={e => setName(e.target.value)} placeholder="Ex : Awa Diop" autoComplete="name" className={inputCls} />
                {errors.name && <p className="mt-1 font-semibold text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="tel" className="mb-1.5 block font-bold text-[#0a4d2e]">Numéro de téléphone (WhatsApp)</label>
                <input id="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Ex : 77 123 45 67" type="tel" inputMode="tel" autoComplete="tel" className={inputCls} />
                {errors.phone && <p className="mt-1 font-semibold text-red-600">{errors.phone}</p>}
              </div>
              <div>
                <p className="mb-1.5 font-bold text-[#0a4d2e]">Comment voulez-vous recevoir votre commande ?</p>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setMethod('delivery')} className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 px-3 py-3 font-black ${method === 'delivery' ? 'border-[#087f3c] bg-[#e8f5ec] text-[#0a4d2e]' : 'border-[#cfe6d6] bg-white text-[#46624f]'}`}><Truck className="h-5 w-5 shrink-0" />Livraison</button>
                  <button type="button" onClick={() => setMethod('pickup')} className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 px-3 py-3 font-black ${method === 'pickup' ? 'border-[#087f3c] bg-[#e8f5ec] text-[#0a4d2e]' : 'border-[#cfe6d6] bg-white text-[#46624f]'}`}><Store className="h-5 w-5 shrink-0" />Récupérer à la boutique</button>
                </div>
              </div>
              {method === 'delivery' ? (
                <div>
                  <label htmlFor="adresse" className="mb-1.5 block font-bold text-[#0a4d2e]">Adresse de livraison</label>
                  <input id="adresse" value={address} onChange={e => setAddress(e.target.value)} placeholder="Ex : Médina, rue 12, Dakar" autoComplete="street-address" className={inputCls} />
                  {errors.address && <p className="mt-1 font-semibold text-red-600">{errors.address}</p>}
                </div>
              ) : (
                <p className="rounded-2xl bg-[#eef7f0] p-4 font-medium text-[#46624f]">Vous récupérez à la boutique : <strong className="text-[#0a4d2e]">Medina Rue 37 angle 20, Dakar</strong>. Pas de frais de livraison.</p>
              )}
            </div>
          </div>

          <div className="mt-4 rounded-[1.5rem] border border-[#cfe6d6] bg-white p-5">
            <div className="flex justify-between text-lg font-black text-[#0a4d2e]"><span>Sous-total</span><span>{formatFCFA(cartTotal)}</span></div>
            <p className="mt-1 text-sm font-medium text-[#46624f]">{method === 'delivery' ? <>Frais de livraison confirmés sur WhatsApp. <DeliveryDateLine /></> : 'Récupération à la boutique : aucun frais.'} Paiement à la livraison : Wave, Orange Money ou espèces.</p>
            {saveFailed && (
              <div className="mt-4 rounded-2xl border-2 border-red-200 bg-red-50 p-4">
                <p className="font-bold text-red-700">La commande n'a pas pu être enregistrée (connexion ?). Elle n'est pas perdue : envoyez-la nous directement sur WhatsApp avec le bouton ci-dessous.</p>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-full bg-[#087f3c] py-3.5 text-center font-black text-white">Envoyer ma commande sur WhatsApp</a>
              </div>
            )}
            <button onClick={submit} disabled={sending} className="mt-4 block w-full rounded-full bg-[#087f3c] py-4 text-center text-lg font-black text-white disabled:opacity-50">
              {sending ? 'Envoi de la commande…' : 'Confirmer la commande'}
            </button>
            <p className="mt-2 text-center text-sm font-medium text-[#46624f]">Votre commande part chez Sakho Apple, puis WhatsApp s'ouvre pour nous prévenir.</p>
          </div>
        </>
      )}
    </div>
  );
}
