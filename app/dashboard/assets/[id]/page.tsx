"use client";

import React, { useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Edit2, Trash2, QrCode, Download, Plus, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import type { Asset } from "@/types";
import QRCode from "react-qr-code";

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

export default function AssetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { assets, updateAsset, deleteAsset, tickets, addTicket, currentUser } = useApp();
  const asset = assets.find((a) => a.id === id);

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Asset>>({});
  const qrRef = useRef<HTMLDivElement>(null);

  const assetTickets = tickets.filter((t) => t.assetId === id);
  const assetUrl = typeof window !== "undefined" ? `${window.location.origin}/dashboard/assets/${id}` : "";

  if (!asset) return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <p className="text-lg font-medium">Actif introuvable.</p>
      <Button asChild variant="outline"><Link href="/dashboard/assets"><ArrowLeft className="mr-2 size-4" /> Retour</Link></Button>
    </div>
  );

  const openEdit = () => { setEditForm({ ...asset }); setEditOpen(true); };
  const handleSave = async () => {
    setSaving(true);
    await updateAsset(id, editForm);
    setSaving(false);
    setEditOpen(false);
  };
  const handleDelete = async () => {
    await deleteAsset(id);
    router.push("/dashboard/assets");
  };

  const handleQrDownload = () => {
    const svg = qrRef.current?.querySelector("svg");
    if (!svg) return;
    const blob = new Blob([svg.outerHTML], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `qr-${id}.svg`; a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateTicket = async () => {
    if (!currentUser) return;
    setSaving(true);
    await addTicket({
      assetId: id, assetName: asset.name,
      description: "Intervention requise sur cet actif.",
      priority: "Moyenne", status: "Ouvert",
      author: currentUser.name, assignedTo: null,
    });
    setSaving(false);
    setTicketOpen(false);
    router.push("/dashboard/tickets");
  };

  const isAdmin = currentUser?.role === "Admin" || currentUser?.role === "Manager";

  return (
    <div className="mx-auto max-w-[1000px] px-5 py-8 md:px-8 md:py-10">
      {/* Back */}
      <Link href="/dashboard/assets" className="mb-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="size-4" /> Retour aux actifs
      </Link>

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary font-mono text-lg font-bold">
            {asset.icon}
          </div>
          <div>
            <h1 className="font-serif text-2xl md:text-3xl">{asset.name}</h1>
            <p className="text-sm text-muted-foreground">{asset.location}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={asset.status} />
          <Button size="sm" variant="outline" onClick={() => setQrOpen(true)}>
            <QrCode className="mr-2 size-4" /> QR Code
          </Button>
          <Button size="sm" variant="outline" onClick={() => setTicketOpen(true)}>
            <ClipboardList className="mr-2 size-4" /> Créer ticket
          </Button>
          {isAdmin && (
            <>
              <Button size="sm" variant="outline" onClick={openEdit}>
                <Edit2 className="mr-2 size-4" /> Modifier
              </Button>
              <Button size="sm" variant="destructive" onClick={() => setDeleteOpen(true)}>
                <Trash2 className="mr-2 size-4" /> Supprimer
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Details grid */}
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="border-border/80 shadow-none">
          <CardHeader>
            <CardTitle className="font-serif text-xl">Informations</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5 text-sm">
              {[
                ["Identifiant", asset.id],
                ["Catégorie",   asset.category],
                ["Marque",      asset.brand || "—"],
                ["Modèle",      asset.model || "—"],
                ["Installation",asset.installDate || "—"],
                ["Fin garantie",asset.warrantyEnd || "—"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">{label}</dt>
                  <dd className={cn("mt-0.5 font-medium",
                    label === "Fin garantie" && asset.warrantyEnd && new Date(asset.warrantyEnd) < new Date()
                      ? "text-destructive" : ""
                  )}>{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        {/* History */}
        <Card className="border-border/80 shadow-none">
          <CardHeader>
            <CardTitle className="font-serif text-xl">Historique des interventions</CardTitle>
          </CardHeader>
          <CardContent>
            {asset.history.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucune intervention enregistrée.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {asset.history.map((h) => (
                  <div key={h.id} className="border-l-2 border-border pl-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{h.action}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">{h.date}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{h.user} — {h.details}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Linked Tickets */}
        <Card className="border-border/80 shadow-none md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-serif text-xl">Tickets liés ({assetTickets.length})</CardTitle>
            <Button size="sm" variant="outline" asChild>
              <Link href="/dashboard/tickets"><Plus className="mr-1 size-3" /> Nouveau</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {assetTickets.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucun ticket pour cet actif.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b text-[10px] uppercase tracking-widest text-muted-foreground">
                    <tr>
                      <th className="pb-2 text-left font-medium">ID</th>
                      <th className="pb-2 text-left font-medium">Description</th>
                      <th className="pb-2 text-left font-medium">Priorité</th>
                      <th className="pb-2 text-left font-medium">Statut</th>
                      <th className="pb-2 text-left font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assetTickets.map((t) => (
                      <tr key={t.id} className="border-b last:border-0">
                        <td className="py-3 font-mono text-xs text-muted-foreground">{t.id}</td>
                        <td className="py-3 max-w-xs truncate">{t.description}</td>
                        <td className="py-3">{t.priority}</td>
                        <td className="py-3">{t.status}</td>
                        <td className="py-3 text-xs text-muted-foreground">{new Date(t.date).toLocaleDateString("fr-MA")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* QR Modal */}
      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="max-w-sm text-center">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">QR Code — {asset.id}</DialogTitle>
          </DialogHeader>
          <div ref={qrRef} className="flex justify-center py-6">
            <QRCode value={assetUrl} size={180} />
          </div>
          <p className="text-xs text-muted-foreground break-all">{assetUrl}</p>
          <DialogFooter className="flex-col gap-2 sm:flex-row">
            <Button variant="outline" className="flex-1" onClick={() => window.print()}>
              🖨️ Imprimer
            </Button>
            <Button className="flex-1" onClick={handleQrDownload}>
              <Download className="mr-2 size-4" /> Télécharger SVG
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Modifier l'actif</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4 sm:grid-cols-2">
            {([
              ["Nom *", "name"], ["Marque", "brand"], ["Modèle", "model"],
              ["Date d'installation", "installDate", "date"],
              ["Fin de garantie", "warrantyEnd", "date"],
            ] as [string, keyof Asset, string?][]).map(([label, key, type]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</label>
                <Input
                  type={type || "text"}
                  value={(editForm as Record<string, string>)[key] ?? ""}
                  onChange={(e) => setEditForm((f) => ({ ...f, [key]: e.target.value }))}
                />
              </div>
            ))}
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Statut</label>
              <Select value={editForm.status} onValueChange={(v) => setEditForm((f) => ({ ...f, status: v as Asset["status"] }))}>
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
            <Button variant="outline" onClick={() => setEditOpen(false)}>Annuler</Button>
            <Button onClick={handleSave} disabled={saving}>{saving ? "Enregistrement…" : "Sauvegarder"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-destructive">Supprimer cet actif?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Cette action est irréversible. L'actif et toutes ses données seront supprimés.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>Annuler</Button>
            <Button variant="destructive" onClick={handleDelete}>Supprimer définitivement</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quick Ticket Modal */}
      <Dialog open={ticketOpen} onOpenChange={setTicketOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Créer un ticket pour {asset.name}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Un ticket d'intervention de priorité Moyenne sera ouvert et lié à cet actif.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTicketOpen(false)}>Annuler</Button>
            <Button onClick={handleCreateTicket} disabled={saving}>{saving ? "Création…" : "Créer le ticket"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
