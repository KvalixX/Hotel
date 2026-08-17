"use client";

import React, { useState, useMemo } from "react";
import { Plus, Filter, Search, ImagePlus, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import type { Ticket, TicketStatus } from "@/types";

const COLUMNS: { id: TicketStatus; label: string; color: string }[] = [
  { id: "Ouvert",   label: "Ouvert",    color: "ticket-open"     },
  { id: "Assigné",  label: "Assigné",   color: "ticket-assigned" },
  { id: "En cours", label: "En cours",  color: "ticket-progress" },
  { id: "Résolu",   label: "Résolu",    color: "ticket-resolved" },
  { id: "Clôturé",  label: "Clôturé",   color: "ticket-closed"   },
];

function PriorityBadge({ priority }: { priority: string }) {
  return (
    <span className={cn("inline-flex rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider",
      priority === "Critique" && "priority-critical",
      priority === "Haute"    && "priority-high",
      priority === "Moyenne"  && "priority-medium",
      priority === "Basse"    && "priority-low",
    )}>
      {priority}
    </span>
  );
}

function TicketCard({ ticket, onClick }: { ticket: Ticket; onClick: () => void }) {
  return (
    <div onClick={onClick} className="cursor-pointer rounded-xl border border-border bg-card p-4 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-tight">{ticket.assetName}</p>
        <PriorityBadge priority={ticket.priority} />
      </div>
      <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{ticket.description}</p>
      <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
        <span>{ticket.author}</span>
        <span className="font-mono">{ticket.id}</span>
      </div>
    </div>
  );
}

const EMPTY_FORM = {
  assetId: null as string | null,
  assetName: "",
  description: "",
  priority: "Moyenne" as Ticket["priority"],
  status: "Ouvert" as TicketStatus,
  assignedTo: null as string | null,
};

export default function TicketsPage() {
  const { tickets, assets, updateTicketStatus, addTicket, addTicketComment, updateTicketPhoto, currentUser } = useApp();
  const [search, setSearch] = useState("");
  const [filterPrio, setFilterPrio] = useState("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [detailTicket, setDetailTicket] = useState<Ticket | null>(null);
  const [commentText, setCommentText] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [reportNotes, setReportNotes] = useState("");
  const [reportOpen, setReportOpen] = useState(false);

  const filtered = useMemo(() =>
    tickets.filter((t) => {
      const matchSearch = `${t.assetName} ${t.description} ${t.id}`.toLowerCase().includes(search.toLowerCase());
      const matchPrio = filterPrio === "all" || t.priority === filterPrio;
      return matchSearch && matchPrio;
    }), [tickets, search, filterPrio]);

  const handleCreate = async () => {
    if (!form.assetName.trim() && !form.description.trim()) return;
    setSaving(true);
    await addTicket({
      assetId: form.assetId,
      assetName: form.assetName || form.assetId || "Général",
      description: form.description,
      priority: form.priority,
      status: "Ouvert",
      author: currentUser?.name ?? "Inconnu",
      assignedTo: null,
    });
    setSaving(false);
    setCreateOpen(false);
    setForm({ ...EMPTY_FORM });
  };

  const handleStatusChange = async (id: string, status: TicketStatus) => {
    setSaving(true);
    if (status === "Clôturé" && detailTicket?.status === "Résolu") {
      setReportOpen(true); setSaving(false); return;
    }
    await updateTicketStatus(id, status);
    setSaving(false);
    if (detailTicket?.id === id) setDetailTicket((t) => t ? { ...t, status } : t);
  };

  const handleCloseWithReport = async () => {
    if (!detailTicket) return;
    setSaving(true);
    await updateTicketStatus(detailTicket.id, "Clôturé", {
      resolvedAt: new Date().toISOString(),
      resolvedBy: currentUser?.name ?? "Inconnu",
      notes: reportNotes,
      partsUsed: [],
    });
    setSaving(false);
    setReportOpen(false);
    setDetailTicket(null);
    setReportNotes("");
  };

  const handleComment = async () => {
    if (!detailTicket || !commentText.trim()) return;
    await addTicketComment(detailTicket.id, commentText);
    setCommentText("");
  };

  const handlePhotoUpload = async (field: "photoBefore" | "photoAfter", e: React.ChangeEvent<HTMLInputElement>) => {
    if (!detailTicket || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = async () => {
      await updateTicketPhoto(detailTicket.id, field, reader.result as string);
      setDetailTicket((t) => t ? { ...t, [field]: reader.result } : t);
    };
    reader.readAsDataURL(file);
  };

  const currentTicket = detailTicket ? (tickets.find((t) => t.id === detailTicket.id) ?? detailTicket) : null;

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-background px-5 py-4 md:px-8">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative max-w-xs flex-1">
            <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher…" className="pl-9" />
          </div>
          <Select value={filterPrio} onValueChange={setFilterPrio}>
            <SelectTrigger className="w-36"><Filter className="mr-2 size-4" /><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes priorités</SelectItem>
              <SelectItem value="Critique">Critique</SelectItem>
              <SelectItem value="Haute">Haute</SelectItem>
              <SelectItem value="Moyenne">Moyenne</SelectItem>
              <SelectItem value="Basse">Basse</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => setCreateOpen(true)}><Plus className="mr-2 size-4" /> Nouveau ticket</Button>
      </div>

      {/* Kanban */}
      <div className="flex flex-1 gap-4 overflow-x-auto p-5 md:p-8">
        {COLUMNS.map((col) => {
          const colTickets = filtered.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="flex w-72 shrink-0 flex-col gap-3">
              <div className={cn("flex items-center justify-between rounded-xl border px-3 py-2", col.color)}>
                <span className="font-mono text-xs font-medium uppercase tracking-widest">{col.label}</span>
                <span className="rounded-full bg-white/60 px-2 py-0.5 font-mono text-xs">{colTickets.length}</span>
              </div>
              <div className="flex flex-col gap-3">
                {colTickets.map((t) => (
                  <TicketCard key={t.id} ticket={t} onClick={() => setDetailTicket(t)} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle className="font-serif text-2xl">Nouveau ticket</DialogTitle></DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Actif concerné</label>
              <Select value={form.assetId ?? "none"} onValueChange={(v) => {
                const asset = assets.find((a) => a.id === v);
                setForm((f) => ({ ...f, assetId: v === "none" ? null : v, assetName: asset?.name ?? "Général" }));
              }}>
                <SelectTrigger><SelectValue placeholder="Sélectionner un actif" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Aucun actif (ticket général)</SelectItem>
                  {assets.map((a) => <SelectItem key={a.id} value={a.id}>{a.name} — {a.location}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            {!form.assetId && (
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Intitulé</label>
                <Input value={form.assetName} onChange={(e) => setForm((f) => ({ ...f, assetName: e.target.value }))} placeholder="ex. Chambre 201, Hall d'entrée…" />
              </div>
            )}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Description *</label>
              <Textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Décrivez le problème rencontré…" rows={3} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Priorité</label>
              <Select value={form.priority} onValueChange={(v) => setForm((f) => ({ ...f, priority: v as Ticket["priority"] }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Basse">Basse</SelectItem>
                  <SelectItem value="Moyenne">Moyenne</SelectItem>
                  <SelectItem value="Haute">Haute</SelectItem>
                  <SelectItem value="Critique">Critique</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Annuler</Button>
            <Button onClick={handleCreate} disabled={saving}>{saving ? "Création…" : "Créer le ticket"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Detail Panel */}
      {currentTicket && (
        <div className="fixed inset-0 z-50 flex items-end justify-end bg-black/30" onClick={() => setDetailTicket(null)}>
          <div className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-background shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <h2 className="font-serif text-xl">{currentTicket.assetName}</h2>
                <p className="font-mono text-xs text-muted-foreground">{currentTicket.id}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setDetailTicket(null)}>✕</Button>
            </div>

            <div className="flex flex-col gap-6 overflow-y-auto p-6">
              <div className="flex flex-wrap gap-2">
                <PriorityBadge priority={currentTicket.priority} />
                <span className="inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium">{currentTicket.status}</span>
              </div>
              <p className="text-sm leading-relaxed">{currentTicket.description}</p>

              {/* Status change */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Changer le statut</label>
                <div className="flex flex-wrap gap-2">
                  {(["Ouvert","Assigné","En cours","Résolu","Clôturé"] as TicketStatus[]).map((s) => (
                    <Button key={s} size="sm" variant={currentTicket.status === s ? "default" : "outline"}
                      onClick={() => handleStatusChange(currentTicket.id, s)} disabled={saving}>
                      {s}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Photos */}
              <div className="grid grid-cols-2 gap-3">
                {(["photoBefore","photoAfter"] as const).map((field) => (
                  <div key={field} className="flex flex-col gap-1">
                    <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                      {field === "photoBefore" ? "Photo avant" : "Photo après"}
                    </label>
                    {currentTicket[field] ? (
                      <img src={currentTicket[field]!} alt={field} className="h-32 w-full rounded-xl object-cover" />
                    ) : (
                      <label className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border hover:border-primary/40 transition-colors">
                        <ImagePlus className="mb-1 size-5 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Ajouter</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload(field, e)} />
                      </label>
                    )}
                  </div>
                ))}
              </div>

              {/* Report (if clôturé) */}
              {currentTicket.report && (
                <div className="rounded-xl border border-[hsl(var(--healthy)/.3)] bg-[hsl(var(--healthy)/.08)] p-4">
                  <p className="font-mono text-xs font-medium uppercase tracking-widest text-[hsl(var(--healthy))]">Rapport d'intervention</p>
                  <p className="mt-2 text-sm">{currentTicket.report.notes}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Résolu par {currentTicket.report.resolvedBy} le {new Date(currentTicket.report.resolvedAt).toLocaleDateString("fr-MA")}
                  </p>
                </div>
              )}

              {/* Comments */}
              <div className="flex flex-col gap-3">
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Commentaires ({currentTicket.comments.length})</p>
                {currentTicket.comments.map((c) => (
                  <div key={c.id} className="rounded-xl bg-secondary/60 p-3">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span>{c.user}</span>
                      <span className="text-muted-foreground">{new Date(c.date).toLocaleDateString("fr-MA")}</span>
                    </div>
                    <p className="mt-1 text-sm">{c.text}</p>
                  </div>
                ))}
                <div className="flex gap-2">
                  <Input value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Ajouter un commentaire…" onKeyDown={(e) => { if (e.key === "Enter") handleComment(); }} />
                  <Button size="sm" onClick={handleComment}><ChevronRight className="size-4" /></Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Close Report Modal */}
      <Dialog open={reportOpen} onOpenChange={setReportOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-serif text-2xl">Clôturer le ticket</DialogTitle></DialogHeader>
          <div className="flex flex-col gap-3 py-4">
            <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Notes d'intervention</label>
            <Textarea value={reportNotes} onChange={(e) => setReportNotes(e.target.value)} rows={4} placeholder="Décrire les actions effectuées, pièces utilisées…" />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReportOpen(false)}>Annuler</Button>
            <Button onClick={handleCloseWithReport} disabled={saving}>{saving ? "Clôture…" : "Générer le rapport et clôturer"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
