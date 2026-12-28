'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, ShoppingCart, Repeat, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdminNotifications } from "@/context/AdminNotificationContext";

// Menu volontairement réduit au strict nécessaire (demande de Lélé, 28/12/2026).
// Les anciennes pages (hero, stock IMEI, catégories, promos, bannières, clients,
// dettes, import…) restent accessibles par URL directe, mais hors du menu.
const navLinks = [
  { href: "/admin/dashboard", label: "Tableau de bord", icon: Home, notificationKey: 'none' },
  { href: "/admin/products", label: "Produits", icon: Package, notificationKey: 'none' },
  { href: "/admin/orders", label: "Commandes", icon: ShoppingCart, notificationKey: 'orders' },
  { href: "/admin/exchanges", label: "Échanges", icon: Repeat, notificationKey: 'exchanges' },
  { href: "/admin/settings", label: "Paramètres", icon: Settings, notificationKey: 'none' },
];

export function AdminSidebar({ isMobile = false }) {
  const pathname = usePathname();
  const { newOrdersCount, newExchangesCount } = useAdminNotifications();

  const getNotificationCount = (key: string) => {
    if (key === 'orders') return newOrdersCount;
    if (key === 'exchanges') return newExchangesCount;
    return 0;
  }

  return (
    <aside className={cn("fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r bg-background md:flex", { "flex z-50": isMobile })}>
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-black text-[#0a4d2e]">
          <img src="/logo-sakho-apple.png" alt="Logo Sakho Apple" className="h-10 w-10 shrink-0 rounded-full border border-[#cfe6d6] bg-white object-cover" />
          Sakho Apple
        </Link>
      </div>
      <nav className="flex-1 overflow-auto p-3">
        <div className="grid gap-2">
          {navLinks.map(link => {
            const isActive = pathname === link.href;
            const LinkIcon = link.icon;
            const notificationCount = getNotificationCount(link.notificationKey);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative flex min-h-[56px] items-center gap-3 rounded-2xl px-4 text-base font-bold transition-colors",
                  isActive ? "bg-[#087f3c] text-white" : "text-[#0a4d2e] hover:bg-[#e8f5ec]"
                )}
              >
                <LinkIcon className="h-6 w-6 shrink-0" />
                <span>{link.label}</span>
                {notificationCount > 0 && (
                  <span className="ml-auto flex h-7 min-w-7 items-center justify-center rounded-full bg-[#f5b301] px-1.5 text-sm font-black text-[#0a4d2e]">
                    {notificationCount}
                  </span>
                )}
              </Link>
            )
          })}
        </div>
        <p className="mt-6 px-2 text-xs leading-relaxed text-muted-foreground">
          Besoin d’autre chose ? Demande à Muse, il s’en occupe.
        </p>
      </nav>
    </aside>
  );
}
