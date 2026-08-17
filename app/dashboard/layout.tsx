"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Wrench, ClipboardList, Package, CalendarClock,
  BrainCircuit, Building2, Settings, LogOut, Menu, X, Bell, ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { useApp } from "@/context/AppContext";
import type { UserRole } from "@/types";

// Navigation items per role
const NAV: { href: string; label: string; icon: React.ElementType; roles: UserRole[] }[] = [
  { href: "/dashboard",            label: "Tableau de bord", icon: LayoutDashboard, roles: ["Manager","Admin"] },
  { href: "/dashboard/assets",     label: "Actifs",          icon: Wrench,          roles: ["Manager","Admin","Technicien","Réception"] },
  { href: "/dashboard/tickets",    label: "Tickets",         icon: ClipboardList,   roles: ["Manager","Admin","Technicien","Réception"] },
  { href: "/dashboard/inventory",  label: "Inventaire",      icon: Package,         roles: ["Manager","Admin","Inventaire"] },
  { href: "/dashboard/maintenance",label: "Maintenance",     icon: CalendarClock,   roles: ["Manager","Admin"] },
  { href: "/dashboard/ai",         label: "Assistant IA",    icon: BrainCircuit,    roles: ["Manager","Admin","Technicien"] },
  { href: "/dashboard/vendors",    label: "Fournisseurs",    icon: Building2,       roles: ["Manager","Admin"] },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const role = currentUser?.role;
  const visibleNav = role ? NAV.filter((n) => n.roles.includes(role)) : [];

  return (
    <div className="min-h-screen bg-secondary/30 text-foreground">
      {/* ── Sidebar ──────────────────────────────────────── */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-5 pt-6 pb-2">
          <Logo light />
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(false)}>
            <X className="size-4" />
          </Button>
        </div>

        {/* Role badge */}
        {currentUser && (
          <div className="mx-5 mt-4 rounded-xl border border-sidebar-border bg-sidebar-accent px-3 py-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-sidebar-foreground/60">Connecté en tant que</p>
            <p className="mt-0.5 text-sm font-medium">{currentUser.name}</p>
            <p className="text-xs text-sidebar-foreground/60">{currentUser.role}</p>
          </div>
        )}

        {/* Nav links */}
        <nav className="mt-6 flex flex-col gap-1 px-3">
          {visibleNav.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
            return (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
                <div className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/65 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}>
                  <Icon className="size-4 shrink-0" />
                  {label}
                  {isActive && <ChevronRight className="ml-auto size-3 opacity-50" />}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="mt-auto flex flex-col gap-1 px-3 pb-6">
          <Link href="/dashboard/settings" onClick={() => setMobileOpen(false)}>
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/65 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors">
              <Settings className="size-4" />
              Paramètres
            </div>
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors">
            <LogOut className="size-4" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Main area ──────────────────────────────────── */}
      <div className="lg:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background/80 px-5 backdrop-blur md:px-8">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu className="size-5" />
          </Button>

          <div className="hidden lg:block" />

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="size-4" />
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-destructive" />
            </Button>
            {currentUser && (
              <Avatar className="size-8 cursor-pointer">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  {currentUser.avatar}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </div>
    </div>
  );
}
