"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Plus, Search, Filter, ArrowRight, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import type { Asset } from "@/types";

const CATEGORIES = ["Kitchen", "Climate", "Laundry", "Wellness", "Facilities", "Electrical"];
const LOCATIONS  = ["Kitchen · North Wing", "Guest Rooms · Floor 2", "Laundry · Ground Floor", "Wellness · Exterior", "Service Core · East", "Basement · Room 04", "Basement · Room 01"];

function StatusBadge({ status }: { status: Asset["status"] }) {
  return (
    <Badge variant="outline" className={cn("gap-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider",
      status === "Operational" && "state-healthy",
      status === "Maintenance" && "state-watch",
      status === "Offline"     && "state-critical",
    )}>
      <span className={cn("size-1.5 rounded-full",
        status === "Operational" ? "state-dot-healthy" : status === "Maintenance" ? "state-dot-watch" : "state-dot-critical"
      )} />
      {status}
    </Badge>
  );
}

const EMPTY: Omit<Asset, "id" | "history"> = {
  name: "", category: "Facilities", location: "Basement · Room 04", status: "Operational",
  brand: "", model: "", installDate: "", warrantyEnd: "", icon: "",
};

export default function AssetsPage() {
  const { assets, addAsset, currentUser } = useApp();
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ ...EMPTY });

  const canCreate = currentUser?.role !== "Réception";

  const filtered = useMemo(() =>
    assets.filter((a) => {
      const matchSearch = `${a.name} ${a.location} ${a.category}`.toLowerCase().includes(search.toLowerCase());
      const matchCat    = filterCat    === "all" || a.category === filterCat;
      const matchStatus = filterStatus === "all" || a.status   === filterStatus;
      return matchSearch && matchCat && matchStatus;
    }), [assets, search, filterCat, filterStatus]);

  const handleSave = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    await addAsset({ ...form, icon: form.name.slice(0, 2).toUpperCase() });
    setSaving(false);
    setOpen(false);
    setForm({ ...EMPTY });
  };

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-8 md:px-8 md:py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Registre</p>
          <h1 className="mt-1 font-serif text-3xl">Actifs hôteliers</h1>
        </div>
        {canCreate && (
          <Button onClick={() => setOpen(true)}>
            <Plus className="mr-2 size-4" /> Nouvel actif
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un actif…"
            className="pl-9"
          />
        </div>
        <Select value={filterCat} onValueChange={setFilterCat}>
          <SelectTrigger className="sm:w-44"><Filter className="mr-2 size-4" /><SelectValue placeholder="Catégorie" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes catégories</SelectItem>
            {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="sm:w-40"><SelectValue placeholder="Statut" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous statuts</SelectItem>
            <SelectItem value="Operational">Opérationnel</SelectItem>
            <SelectItem value="Maintenance">En maintenance</SelectItem>
            <SelectItem value="Offline">Hors service</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((asset) => (
          <Link key={asset.id} href={`/dashboard/assets/${asset.id}`}>
            <Card className="group border-border/80 shadow-none hover:border-primary/40 hover:shadow-md transition-all cursor-pointer">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-secondary font-mono text-xs font-bold">
                      {asset.icon}
                    </div>
                    <div>
                      <p className="font-medium leading-tight">{asset.name}</p>
                      <p className="text-xs text-muted-foreground">{asset.location}</p>
                    </div>
                  </div>
                  <StatusBadge status={asset.status} />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest">Catégorie</p>
                    <p className="mt-0.5 font-medium text-foreground">{asset.category}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest">Marque</p>
                    <p className="mt-0.5 font-medium text-foreground">{asset.brand || "—"}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest">Installation</p>
                    <p className="mt-0.5 font-medium text-foreground">{asset.installDate || "—"}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest">Garantie</p>
                    <p className={cn("mt-0.5 font-medium", asset.warrantyEnd && new Date(asset.warrantyEnd) < new Date() ? "text-destructive" : "text-foreground")}>
                      {asset.warrantyEnd || "—"}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{asset.history.length} intervention{asset.history.length !== 1 ? "s" : ""}</span>
                  <ArrowRight className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center text-muted-foreground">
          <Wrench className="mb-4 size-10 opacity-20" />
          <p className="text-sm">Aucun actif trouvé.</p>
        </div>
      )}

      {/* Create modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Nouvel actif</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4 sm:grid-cols-2">
            {[
              { label: "Nom de l'équipement *", key: "name", placeholder: "ex. Lave-vaisselle pro" },
              { label: "Marque", key: "brand", placeholder: "ex. Hobart" },
              { label: "Modèle", key: "model", placeholder: "ex. LXiH-2" },
              { label: "Date d'installation", key: "installDate", placeholder: "", type: "date" },
              { label: "Fin de garantie", key: "warrantyEnd", placeholder: "", type: "date" },
            ].map(({ label, key, placeholder, type }) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</label>
                <Input
                  type={type || "text"}
                  value={(form as Record<string, string>)[key]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  placeholder={placeholder}
                />
              </div>
            ))}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Catégorie</label>
              <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Localisation</label>
              <Select value={form.location} onValueChange={(v) => setForm((f) => ({ ...f, location: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{LOCATIONS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Statut initial</label>
              <Select value={form.status} onValueChange={(v) => setForm((f) => ({ ...f, status: v as Asset["status"] }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Operational">Opérationnel</SelectItem>
                  <SelectItem value="Maintenance">En maintenance</SelectItem>
                  <SelectItem value="Offline">Hors service</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Enregistrement…" : "Créer l'actif"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
