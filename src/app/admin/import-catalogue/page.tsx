'use client';
import { useState } from 'react';
import { collection, deleteDoc, doc, getDocs, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { CATALOG, CATEGORY_LABELS } from '@/lib/catalog-voulani';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const BATCH = 'refonte-voulani-2026-12-28';

/**
 * Import du catalogue 40 produits (prix relevés le 28/12/2026).
 * Idempotent : document déterministe par slug, relancer met à jour sans doublon.
 * Réversible : "Annuler l'import" supprime uniquement les documents de ce lot.
 * Ne supprime jamais les anciens produits ; leur désactivation est une option séparée.
 */
export default function ImportCataloguePage() {
  const [log, setLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [deactivateOld, setDeactivateOld] = useState(false);
  const say = (m: string) => setLog(l => [...l, m]);

  async function runImport() {
    if (!window.confirm(`Importer/mettre à jour les ${CATALOG.length} produits du nouveau catalogue ?`)) return;
    setBusy(true); setLog([]);
    try {
      for (const [index, p] of CATALOG.entries()) {
        await setDoc(doc(db, 'products', p.slug), {
          name: p.name, slug: p.slug, status: 'active',
          categoryId: p.category, categoryName: CATEGORY_LABELS[p.category],
          thumbnail: p.image, keywords: [p.name.toLowerCase(), p.category],
          batteryHealth: p.condition === 'Scellé' ? '100%' : '90-100%',
          condition: p.condition, colors: ['Noir', 'Blanc', 'Bleu', 'Vert'],
          variants: p.variants.map(v => ({ storage: v.label, price: v.price })),
          stockNote: p.stockNote, sortOrder: index,
          hasIMEI: false, isFeatured: false, isFlashSale: false,
          importBatch: BATCH, updatedAt: serverTimestamp(),
        }, { merge: true });
        say(`OK ${p.name} (${p.condition})`);
      }
      if (deactivateOld) {
        const snap = await getDocs(collection(db, 'products'));
        let n = 0;
        for (const d of snap.docs) {
          if (d.data().importBatch !== BATCH && d.data().status === 'active') {
            await updateDoc(d.ref, { status: 'inactive' }); n++;
          }
        }
        say(`${n} ancien(s) produit(s) désactivé(s) (pas supprimés, réactivables).`);
      }
      say('Import terminé.');
    } catch (e: any) { say(`Erreur : ${e?.message || e}`); }
    setBusy(false);
  }

  async function rollback() {
    if (!window.confirm("Annuler l'import ? Seuls les produits de ce lot seront supprimés.")) return;
    setBusy(true);
    try {
      const snap = await getDocs(query(collection(db, 'products'), where('importBatch', '==', BATCH)));
      for (const d of snap.docs) await deleteDoc(d.ref);
      say(`${snap.size} produit(s) du lot supprimé(s). Les anciens produits sont intacts.`);
    } catch (e: any) { say(`Erreur : ${e?.message || e}`); }
    setBusy(false);
  }

  return (
    <div className="space-y-4 p-4 md:p-8">
      <h1 className="text-2xl font-black">Import catalogue refonte</h1>
      <Card><CardHeader><CardTitle>{CATALOG.length} produits, prix relevés le 28/12/2026</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Avant tout import : vérifier qu’une sauvegarde du catalogue actuel existe.
            L’import est idempotent (relançable sans doublon) et réversible.
            Les anciens produits ne sont jamais supprimés par cet outil.
          </p>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={deactivateOld} onChange={e => setDeactivateOld(e.target.checked)} />
            Désactiver aussi les anciens produits (sans les supprimer)
          </label>
          <div className="flex flex-wrap gap-2">
            <Button onClick={runImport} disabled={busy}>Importer / mettre à jour</Button>
            <Button variant="destructive" onClick={rollback} disabled={busy}>Annuler l’import</Button>
          </div>
          {log.length > 0 && <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-muted p-3 text-xs">{log.join('\n')}</pre>}
        </CardContent>
      </Card>
    </div>
  );
}
