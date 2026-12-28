'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Loader2 } from "lucide-react";

// Paramètres simplifiés : seulement l'essentiel de la boutique.
// Les autres réglages déjà en base sont conservés tels quels (sauvegarde en fusion).
interface SettingsData {
  shopName: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  address?: string;
  logoUrl?: string;
  [key: string]: unknown;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>({
    shopName: 'Sakho Apple',
    contactEmail: 'sakho1555@gmail.com',
    contactPhone: '+221781395893',
    whatsappNumber: '221781395893',
    address: 'Medina Rue 37 angle 20, Dakar',
    logoUrl: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const snap = await getDoc(doc(db, 'settings', 'general'));
        if (snap.exists()) {
          const data = snap.data() as Partial<SettingsData>;
          setSettings(prev => ({
            ...prev,
            ...data,
            whatsappNumber: data.whatsappNumber || prev.whatsappNumber,
          }));
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
        toast({ variant: 'destructive', title: "Erreur", description: "Impossible de charger les paramètres." });
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, [toast]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'general'), settings, { merge: true });
      toast({ title: "Succès", description: "Les paramètres ont été mis à jour." });
    } catch (error) {
      console.error("Error saving settings:", error);
      toast({ variant: 'destructive', title: "Erreur", description: "Une erreur est survenue lors de l'enregistrement." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setSettings(prev => ({ ...prev, [id]: value }));
  };

  if (isLoading) {
    return (
      <div className="flex h-64 w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const fields = [
    { id: 'shopName', label: 'Nom de la boutique', type: 'text', placeholder: 'Sakho Apple' },
    { id: 'contactPhone', label: 'Téléphone', type: 'tel', placeholder: '+221781395893' },
    { id: 'whatsappNumber', label: 'Numéro WhatsApp (commandes)', type: 'tel', placeholder: '221781395893' },
    { id: 'address', label: 'Adresse de la boutique', type: 'text', placeholder: 'Medina Rue 37 angle 20, Dakar' },
    { id: 'contactEmail', label: 'Email', type: 'email', placeholder: 'sakho1555@gmail.com' },
    { id: 'logoUrl', label: 'Logo (lien de l’image, laisser vide si aucun)', type: 'url', placeholder: 'https://...' },
  ] as const;

  return (
    <div className="mx-auto max-w-2xl space-y-6 overflow-x-clip">
      <h1 className="text-3xl font-black text-[#0a4d2e]">Paramètres</h1>

      <Card>
        <CardHeader>
          <CardTitle>Ma boutique</CardTitle>
          <CardDescription>Ces informations s’affichent sur le site. Modifie, puis enregistre.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {fields.map(f => (
            <div key={f.id} className="space-y-2">
              <Label htmlFor={f.id} className="text-base font-bold">{f.label}</Label>
              <Input
                id={f.id}
                type={f.type}
                placeholder={f.placeholder}
                value={String(settings[f.id] ?? '')}
                onChange={handleChange}
                className="min-h-[52px] text-base"
              />
            </div>
          ))}
          {settings.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={String(settings.logoUrl)} alt="Aperçu du logo" className="h-20 w-20 rounded-xl border object-contain p-2" />
          ) : null}
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave} disabled={isSaving} className="min-h-[56px] w-full rounded-full bg-[#087f3c] text-base font-black text-white hover:bg-[#056b31]">
            {isSaving && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            Enregistrer
          </Button>
        </CardFooter>
      </Card>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Paiement à la livraison (Wave, Orange Money, espèces) et livraison 24h à Dakar :
        c’est déjà réglé sur le site, rien à toucher ici.
      </p>
    </div>
  );
}
