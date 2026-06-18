import { useState } from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, Package, ShoppingCart, Users, Bot, User, LogOut, ChevronRight, Store, Tag, FileText, Bell, Menu, X } from "lucide-react";
import { useClerk } from "@clerk/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetMe, useGetDashboardStats } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/productos", label: "Productos", icon: Package },
  { href: "/app/pedidos", label: "Pedidos", icon: ShoppingCart },
  { href: "/app/clientes", label: "Clientes", icon: Users },
  { href: "/app/ia", label: "Asistente IA", icon: Bot },
];

const STORE_ITEMS = [
  { href: "/app/mi-tienda", label: "Mi Tienda", icon: Store },
  { href: "/app/cupones", label: "Cupones", icon: Tag },
  { href: "/app/notificaciones", label: "Notificaciones", icon: Bell },
];

const BILLING_ITEMS = [
  { href: "/app/facturacion", label: "Facturación", icon: FileText },
];

const ACCOUNT_ITEMS = [
  { href: "/app/perfil", label: "Perfil", icon: User },
];

function NavSection({ items, label, badge, onNavigate }: { items: typeof NAV_ITEMS; label?: string; badge?: Record<string, number>; onNavigate?: () => void }) {
  const [location] = useLocation();
  return (
    <div>
      {label && <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60 px-3 mb-1 mt-3">{label}</p>}
      {items.map(({ href, label: itemLabel, icon: Icon }) => {
        const isActive = location === href || (href !== "/app" && location.startsWith(href));
        const badgeCount = badge?.[href];
        return (
          <Link key={href} href={href} onClick={onNavigate}>
            <div
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm mb-0.5 transition-colors cursor-pointer",
                isActive
                  ? "bg-primary/15 text-primary font-medium"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {itemLabel}
              {badgeCount !== undefined && badgeCount > 0 && (
                <span className="ml-auto min-w-[18px] h-[18px] rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center px-1">
                  {badgeCount}
                </span>
              )}
              {isActive && !badgeCount && <ChevronRight className="ml-auto h-3 w-3" />}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function AppSidebar() {
  const { signOut } = useClerk();
  const { data: me } = useGetMe();
  const { data: stats } = useGetDashboardStats();
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  const [mobileOpen, setMobileOpen] = useState(false);

  const pendingBadge: Record<string, number> = {};
  if (stats?.newOrdersCount && stats.newOrdersCount > 0) {
    pendingBadge["/app/pedidos"] = stats.newOrdersCount;
  }

  const sidebarContent = (
    <>
      <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
        <Link href="/">
          <img src="/logo.svg" alt="VektraHub" className="h-7 w-auto" />
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="md:hidden p-1 rounded-md hover:bg-muted/50 text-muted-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {me?.business && (
        <div className="px-4 py-3 border-b border-sidebar-border">
          <p className="text-xs text-muted-foreground mb-1">Negocio</p>
          <p className="text-sm font-semibold text-foreground truncate">{me.business.name}</p>
          <div className="mt-1 flex items-center gap-2">
            <Badge
              variant="secondary"
              className={cn(
                "text-xs uppercase tracking-wide",
                me.business.plan === "pro"
                  ? "bg-primary/20 text-primary border-primary/30"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {me.business.plan}
            </Badge>
            <span className="text-xs text-muted-foreground capitalize">{me.business.sector}</span>
          </div>
        </div>
      )}

      <nav className="flex-1 px-2 py-3 overflow-y-auto">
        <NavSection items={NAV_ITEMS} badge={pendingBadge} onNavigate={() => setMobileOpen(false)} />
        <NavSection items={STORE_ITEMS} label="Tienda online" onNavigate={() => setMobileOpen(false)} />
        <NavSection items={BILLING_ITEMS} label="Facturación" onNavigate={() => setMobileOpen(false)} />
        <NavSection items={ACCOUNT_ITEMS} label="Cuenta" onNavigate={() => setMobileOpen(false)} />
      </nav>

      <div className="p-3 border-t border-sidebar-border">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground hover:bg-muted/50"
          onClick={() => signOut({ redirectUrl: basePath || "/" })}
        >
          <LogOut className="h-4 w-4" />
          Cerrar sesión
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-background/95 backdrop-blur-sm border-b border-border z-30 flex items-center px-4 gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg hover:bg-muted/50 text-foreground"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/app">
          <img src="/logo.svg" alt="VektraHub" className="h-6 w-auto" />
        </Link>
        {pendingBadge["/app/pedidos"] > 0 && (
          <Link href="/app/pedidos" className="ml-auto">
            <span className="inline-flex items-center gap-1.5 bg-primary/15 text-primary text-xs font-semibold px-2.5 py-1 rounded-full border border-primary/30">
              <ShoppingCart className="h-3 w-3" />
              {pendingBadge["/app/pedidos"]} nuevo{pendingBadge["/app/pedidos"] > 1 ? "s" : ""}
            </span>
          </Link>
        )}
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar — desktop always visible, mobile slides in */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-60 bg-sidebar border-r border-sidebar-border flex flex-col z-50 transition-transform duration-300 ease-in-out",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
