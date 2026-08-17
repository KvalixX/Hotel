"use client";

import React, { useState, useMemo } from "react";
import { Plus, Search, AlertTriangle, ArrowDown, ArrowUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import type { InventoryItem } from "@/types";

const CATS = ["Climatisation", "Plomberie", "Électricité", "Mécanique", "Général"];

export default function InventoryPage() {
  const { inventory, addInventoryItem, adjustStock, currentUser } = useApp();
  const [search, setSearch] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [adjustOpen, setAdjustOpen] = useState<InventoryItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Général", quantity: 0, minThreshold: 5, vendor: "", price: 0 });
  const [adjustDelta, setAdjustDelta] = useState(1);
  const [adjustType, setAdjustType] = useState<"Entrée" | "Sortie">("Sortie");
  const [adjustReason, setAdjustReason] = useState("");

  const canEdit = currentUser?.role !== "Technicien" && currentUser?.role !== "Réception";

  const filtered = useMemo(() =>
    inventory.filter((i) =>
      `${i.name} ${i.category} ${i.vendor}`.toLowerCase().includes(search.toLowerCase())
    ), [inventory, search]);

  const lowStockCount = inventory.filter((i) => i.quantity < i.minThreshold).length;

  const handleCreate = async () => {
    setSaving(true);
    await addInventoryItem(form);
    setSaving(false);
    setCreateOpen(false);
    setForm({ name: "", category: "Général", quantity: 0, minThreshold: 5, vendor: "", price: 0 });
  };

  const handleAdjust = async () => {
    if (!adjustOpen) return;
    setSaving(true);
    const delta = adjustType === "Sortie" ? -adjustDelta : adjustDelta;
    await adjustStock(adjustOpen.id, delta, adjustReason, adjustType);
    setSaving(false);
    setAdjustOpen(null);
    setAdjustReason("");
    setAdjustDelta(1);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-8 md:px-8 md:py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Gestion des stocks</p>
          <h1 className="mt-1 font-serif text-3xl">Inventaire</h1>
          {lowStockCount > 0 && (
            <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
              <AlertTriangle className="size-3.5" />
              {lowStockCount} article{lowStockCount > 1 ? "s" : ""} sous le seuil critique
            </p>
          )}
        </div>
        {canEdit && (
          <Button onClick={() => setCreateOpen(true)}><Plus className="mr-2 size-4" /> Nouvel article</Button>
        )}
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un article…" className="pl-9" />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[700px] text-sm">
          <thead className="border-b border-border bg-secondary/40">
            <tr>
              {["Article","Catégorie","Stock","Seuil min","Fournisseur","Prix unit.","Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => {
              const isLow = item.quantity < item.minThreshold;
              return (
                <tr key={item.id} className="border-b border-border/60 last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      {isLow && <AlertTriangle className="size-3.5 text-destructive shrink-0" />}
                      <span className={cn("font-medium", isLow && "text-destructive")}>{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <Badge variant="outline" className="rounded-full text-[10px] uppercase tracking-wider">{item.category}</Badge>
                  </td>
                  <td className="px-4 py-4">
                    <span className={cn("font-mono text-base font-bold", isLow ? "text-destructive" : "text-foreground")}>
                      {item.quantity}
                    </span>
                  </td>
                  <td className="px-4 py-4 font-mono text-muted-foreground">{item.minThreshold}</td>
                  <td className="px-4 py-4 text-muted-foreground">{item.vendor}</td>
                  <td className="px-4 py-4 font-mono">{item.price.toLocaleString("fr-MA")} MAD</td>
                  <td className="px-4 py-4">
                    {canEdit && (
                      <Button size="sm" variant="outline" onClick={() => setAdjustOpen(item)}>
                        Ajuster
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Movement history (collapsed per item) */}
      <div className="mt-8">
        <h2 className="mb-4 font-serif text-xl">Derniers mouvements</h2>
        <div className="flex flex-col gap-2">
          {inventory.flatMap((i) => i.history.map((m) => ({ ...m, itemName: i.name }))).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15).map((m) => (
            <div key={m.id} className="flex items-center gap-4 rounded-xl border border-border px-4 py-3">
              <div className={cn("flex size-7 items-center justify-center rounded-lg", m.type === "Entrée" ? "state-healthy" : "state-critical")}>
                {m.type === "Entrée" ? <ArrowDown className="size-3.5" /> : <ArrowUp className="size-3.5" />}
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium">{m.itemName}</span>
                <p className="text-xs text-muted-foreground">{m.reason}</p>
              </div>
              <div className="text-right">
                <span className={cn("font-mono text-sm font-bold", m.type === "Entrée" ? "text-[hsl(var(--healthy))]" : "text-[hsl(var(--critical))]")}>
                  {m.type === "Entrée" ? "+" : "-"}{m.quantity}
                </span>
                <p className="font-mono text-[10px] text-muted-foreground">{m.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle className="font-serif text-2xl">Nouvel article</DialogTitle></DialogHeader>
          <div className="grid gap-4 py-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Nom *</label>
              <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="ex. Filtre HVAC" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Catégorie</label>
              <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{CATS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Fournisseur</label>
              <Input value={form.vendor} onChange={(e) => setForm((f) => ({ ...f, vendor: e.target.value }))} placeholder="ex. Carrier Maroc" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Quantité initiale</label>
              <Input type="number" value={form.quantity} onChange={(e) => setForm((f) => ({ ...f, quantity: +e.target.value }))} min={0} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Seuil min</label>
              <Input type="number" value={form.minThreshold} onChange={(e) => setForm((f) => ({ ...f, minThreshold: +e.target.value }))} min={1} />
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Prix unitaire (MAD)</label>
              <Input type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: +e.target.value }))} min={0} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Annuler</Button>
            <Button onClick={handleCreate} disabled={saving}>{saving ? "Ajout…" : "Ajouter au stock"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Adjust Modal */}
      <Dialog open={!!adjustOpen} onOpenChange={() => setAdjustOpen(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Ajuster le stock — {adjustOpen?.name}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex items-center gap-4 rounded-xl bg-secondary/50 p-4">
              <span className="text-sm text-muted-foreground">Stock actuel :</span>
              <span className="font-mono text-2xl font-bold">{adjustOpen?.quantity}</span>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Type de mouvement</label>
              <Select value={adjustType} onValueChange={(v) => setAdjustType(v as "Entrée" | "Sortie")}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Entrée">Entrée (réapprovisionnement)</SelectItem>
                  <SelectItem value="Sortie">Sortie (utilisation)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Quantité</label>
              <Input type="number" value={adjustDelta} onChange={(e) => setAdjustDelta(Math.max(1, +e.target.value))} min={1} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Motif</label>
              <Input value={adjustReason} onChange={(e) => setAdjustReason(e.target.value)} placeholder="ex. Utilisé pour ticket TK-2042" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAdjustOpen(null)}>Annuler</Button>
            <Button onClick={handleAdjust} disabled={saving}>{saving ? "Mise à jour…" : "Confirmer"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
