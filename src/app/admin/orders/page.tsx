// src/app/admin/orders/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { AdminTableFilters } from '@/components/admin/AdminTableFilters';
import { useAdminTableFilters, searchInFields, sortByString, sortByNumber, sortByDate } from '@/hooks/use-admin-table-filters';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, MoreHorizontal, Loader2, Truck, CheckCircle, Package, Store, Eye, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, doc, updateDoc, deleteDoc, DocumentData, orderBy } from 'firebase/firestore';
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { useAdminNotifications } from '@/context/AdminNotificationContext';

type OrderStatus = "En attente" | "En cours" | "Livrée" | "Annulée";

const statusColors: Record<OrderStatus, "default" | "secondary" | "outline" | "destructive"> = {
  "Livrée": "default",
  "En cours": "secondary",
  "En attente": "outline",
  "Annulée": "destructive",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<DocumentData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<DocumentData | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<DocumentData | null>(null);
  const [confirmCleanup, setConfirmCleanup] = useState(false);
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();
  const { clearNewOrders } = useAdminNotifications();

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const ordersData: DocumentData[] = [];
      querySnapshot.forEach((doc) => {
        ordersData.push({ id: doc.id, ...doc.data() });
      });
      setOrders(ordersData);
      setIsLoading(false);
      clearNewOrders(); // Marquer les commandes comme vues
    });

    return () => unsubscribe();
  }, [clearNewOrders]);

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await updateDoc(doc(db, "orders", orderId), { status });
      toast({ title: "Succès", description: "Le statut de la commande a été mis à jour." });
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Erreur", description: "Impossible de mettre à jour le statut." });
    }
  };


  // Sauvegarde complète des commandes (fichier JSON téléchargé) avant tout nettoyage.
  const downloadBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      count: orders.length,
      orders: orders.map(o => JSON.parse(JSON.stringify(o))),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sauvegarde-commandes-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Sauvegarde téléchargée", description: `${orders.length} commande(s) dans le fichier.` });
  };

  const deleteOrder = async (order: DocumentData) => {
    setBusy(true);
    try {
      await deleteDoc(doc(db, "orders", order.id));
      toast({ title: "Commande supprimée", description: "La commande a été supprimée." });
      setConfirmDelete(null);
      if (selectedOrder?.id === order.id) setSelectedOrder(null);
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Erreur", description: "Impossible de supprimer cette commande." });
    } finally { setBusy(false); }
  };

  // Nettoyage demandé par Lélé : supprimer toutes les commandes sauf la plus récente.
  const cleanupOrders = async () => {
    const sorted = [...orders].sort((a, b) => (b.date?.seconds || 0) - (a.date?.seconds || 0));
    const toDelete = sorted.slice(1);
    setBusy(true);
    try {
      for (const o of toDelete) await deleteDoc(doc(db, "orders", o.id));
      toast({ title: "Nettoyage terminé", description: `${toDelete.length} ancienne(s) commande(s) supprimée(s). La plus récente est gardée.` });
      setConfirmCleanup(false);
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Erreur", description: "Le nettoyage a échoué en cours de route. Vérifie la liste." });
    } finally { setBusy(false); }
  };

  const handleViewOrder = (order: DocumentData) => {
    setSelectedOrder(order);
  };

  const {
    searchTerm, setSearchTerm, sortBy, setSortBy, filterBy, setFilterBy,
    filtered: filteredOrders, resetFilters, resultCount, totalCount,
  } = useAdminTableFilters(orders, {
    searchFn: (o, term) =>
      searchInFields(o as Record<string, unknown>, term, ['id', 'customerName', 'customerPhone', 'status']),
    filterFn: (o, filter) => filter === 'all' || o.status === filter,
    sortFn: (a, b, sort) => {
      switch (sort) {
        case 'date-desc': return sortByDate(a.date, b.date, 'desc');
        case 'date-asc': return sortByDate(a.date, b.date, 'asc');
        case 'total-desc': return sortByNumber(a.total ?? 0, b.total ?? 0, 'desc');
        case 'total-asc': return sortByNumber(a.total ?? 0, b.total ?? 0, 'asc');
        case 'name-asc': return sortByString(a.customerName ?? '', b.customerName ?? '', 'asc');
        default: return 0;
      }
    },
    defaultSort: 'date-desc',
  });

  const orderFilterOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'En attente', label: 'En attente' },
    { value: 'En cours', label: 'En cours' },
    { value: 'Livrée', label: 'Livrée' },
    { value: 'Annulée', label: 'Annulée' },
  ];

  const orderSortOptions = [
    { value: 'date-desc', label: 'Date (récent)' },
    { value: 'date-asc', label: 'Date (ancien)' },
    { value: 'total-desc', label: 'Total décroissant' },
    { value: 'total-asc', label: 'Total croissant' },
    { value: 'name-asc', label: 'Client (A-Z)' },
  ];

  return (
    <>
      <div className="space-y-6 overflow-x-clip">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Commandes</h1>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={downloadBackup} disabled={busy || orders.length === 0} className="min-h-[48px] rounded-full font-bold">
              <Download className="mr-2 h-4 w-4" /> Sauvegarde
            </Button>
            <Button variant="destructive" onClick={() => setConfirmCleanup(true)} disabled={busy || orders.length <= 1} className="min-h-[48px] rounded-full font-bold">
              <Trash2 className="mr-2 h-4 w-4" /> Nettoyer les anciennes
            </Button>
          </div>
        </div>

        {confirmCleanup && (
          <div className="space-y-3 rounded-[1.4rem] border-2 border-red-300 bg-red-50 p-5">
            <p className="text-base font-black text-red-900">
              Supprimer {Math.max(orders.length - 1, 0)} ancienne(s) commande(s) et garder seulement la plus récente ?
            </p>
            <p className="text-sm text-red-900/80">Pense à télécharger la sauvegarde d’abord. Cette action ne peut pas être annulée ici.</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="destructive" onClick={cleanupOrders} disabled={busy} className="min-h-[52px] rounded-full px-6 font-black">
                {busy ? 'Suppression…' : 'Oui, supprimer les anciennes'}
              </Button>
              <Button variant="outline" onClick={() => setConfirmCleanup(false)} disabled={busy} className="min-h-[52px] rounded-full px-6 font-bold">Non, revenir</Button>
            </div>
          </div>
        )}
        {confirmDelete && (
          <div className="space-y-3 rounded-[1.4rem] border-2 border-red-300 bg-red-50 p-5">
            <p className="text-base font-black text-red-900">
              Supprimer la commande de {confirmDelete.customerName || 'ce client'} ({confirmDelete.totalFormatted || ''}) ?
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="destructive" onClick={() => deleteOrder(confirmDelete)} disabled={busy} className="min-h-[52px] rounded-full px-6 font-black">
                {busy ? 'Suppression…' : 'Oui, supprimer'}
              </Button>
              <Button variant="outline" onClick={() => setConfirmDelete(null)} disabled={busy} className="min-h-[52px] rounded-full px-6 font-bold">Non, revenir</Button>
            </div>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Liste des commandes</CardTitle>
            <CardDescription>Suivez et gérez les commandes des clients.</CardDescription>
          </CardHeader>
          <CardContent>
            <AdminTableFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              searchPlaceholder="Rechercher une commande..."
              sortBy={sortBy}
              onSortChange={setSortBy}
              sortOptions={orderSortOptions}
              filterBy={filterBy}
              onFilterChange={setFilterBy}
              filterOptions={orderFilterOptions}
              resultCount={resultCount}
              totalCount={totalCount}
              onReset={resetFilters}
              className="mb-4"
            />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Commande</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Livraison</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                    </TableCell>
                  </TableRow>
                ) : filteredOrders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      Aucune commande trouvée.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono">{order.id.substring(0, 7)}</TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell>{order.date?.seconds ? new Date(order.date.seconds * 1000).toLocaleDateString('fr-FR') : 'Date non disponible'}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {order.deliveryMethod === 'Livraison à domicile' ? <Truck className="h-4 w-4" /> : <Store className="h-4 w-4" />}
                          {order.deliveryMethod || '1-Clic'}
                        </div>
                      </TableCell>
                      <TableCell>{order.totalFormatted || (order.total != null ? `${order.total.toLocaleString('fr-FR')} CFA` : (order.price ? `${order.price} CFA` : 'N/A'))}</TableCell>
                      <TableCell>
                        <Badge variant={statusColors[order.status as OrderStatus] || 'outline'}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleViewOrder(order)}>
                                <Eye className="mr-2 h-4 w-4" />
                                Voir les détails
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel>Changer le statut</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => updateOrderStatus(order.id, 'En attente')}>
                              <Package className="mr-2 h-4 w-4" /> En attente
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateOrderStatus(order.id, 'En cours')}>
                              <Truck className="mr-2 h-4 w-4" /> En cours
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateOrderStatus(order.id, 'Livrée')}>
                               <CheckCircle className="mr-2 h-4 w-4" /> Livrée
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setConfirmDelete(order)} className="font-bold text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" /> Supprimer cette commande
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Détails de la commande</DialogTitle>
            <DialogDescription>
              ID: <span className="font-mono">{selectedOrder?.id}</span>
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <h3 className="font-semibold">Informations Client</h3>
                    <p className="text-sm"><strong>Nom:</strong> {selectedOrder.customerName}</p>
                    <p className="text-sm"><strong>Téléphone:</strong> {selectedOrder.customerPhone}</p>
                    <p className="text-sm"><strong>Adresse:</strong> {selectedOrder.customerAddress || selectedOrder.address || 'N/A'}</p>
                </div>
                 <div className="space-y-2">
                    <h3 className="font-semibold">Informations Commande</h3>
                    <p className="text-sm"><strong>Date:</strong> {selectedOrder.date?.seconds ? new Date(selectedOrder.date.seconds * 1000).toLocaleString('fr-FR') : 'N/A'}</p>
                    <p className="text-sm"><strong>Livraison:</strong> {selectedOrder.deliveryMethod || 'Achat 1-Clic'}</p>
                    <p className="text-sm"><strong>Statut:</strong> <Badge variant={statusColors[selectedOrder.status as OrderStatus] || 'outline'}>{selectedOrder.status}</Badge></p>
                    <p className="text-lg font-bold"><strong>Total:</strong> {selectedOrder.totalFormatted}</p>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-2">Articles commandés</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produit</TableHead>
                      <TableHead>Quantité</TableHead>
                      <TableHead className="text-right">Prix Unitaire</TableHead>
                      <TableHead className="text-right">Sous-total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.items && selectedOrder.items.length > 0 ? selectedOrder.items.map((item: any) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {item.thumbnail && <Image src={item.thumbnail} alt={item.name} width={40} height={40} className="rounded-md object-cover" />}
                            <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-xs text-muted-foreground">{item.storage}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell className="text-right">{item.price?.toLocaleString('fr-FR')} CFA</TableCell>
                        <TableCell className="text-right">{((item.price || 0) * (item.quantity || 1)).toLocaleString('fr-FR')} CFA</TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-4">
                          <p className="font-medium">{selectedOrder.productName || 'Produit 1-Clic'}</p>
                          <p className="text-xs text-muted-foreground">{selectedOrder.storage || ''}</p>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
