"use client";

import React, { useState } from "react";
import { Plus, CalendarDays, Trash2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import type { PreventivePlan } from "@/types";

const FREQ_COLOR: Record<string, string> = {
  Hebdomadaire: "state-healthy",
  "Bi-hebdomadaire": "border-emerald-300 bg-emerald-50 text-emerald-700",
  Mensuelle: "ticket-open",
  Trimestrielle: "ticket-assigned",
  Annuelle: "state-neutral",
};

// Build a simple calendar view of current month
function buildCalendar(year: number, month: number, plans: PreventivePlan[]) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(firstDay === 0 ? 6 : firstDay - 1).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  // Map of day -> plan names
  const dayMap: Record<number, string[]> = {};
  plans.forEach((p) => {
    const d = new Date(p.nextDate);
    if (d.getFullYear() === year && d.getMonth() === month) {
      const day = d.getDate();
      if (!dayMap[day]) dayMap[day] = [];
      dayMap[day].push(p.title);
    }
  });
  return { cells, dayMap };
}

const MONTHS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
const DAYS_SHORT = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];

export default function MaintenancePage() {
  const { preventivePlans, addPreventivePlan, deletePreventivePlan, addTicket, currentUser } = useApp();
  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  const [createOpen, setCreateOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [triggering, setTriggering] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<PreventivePlan, "id">>({
    title: "", category: "Climate", description: "", frequency: "Mensuelle",
    nextDate: new Date().toISOString().split("T")[0],
  });

  const { cells, dayMap } = buildCalendar(calYear, calMonth, preventivePlans);
  const upcomingPlans = [...preventivePlans].sort((a, b) => a.nextDate.localeCompare(b.nextDate));

  const handleCreate = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    await addPreventivePlan(form);
    setSaving(false);
    setCreateOpen(false);
    setForm({ title: "", category: "Climate", description: "", frequency: "Mensuelle", nextDate: new Date().toISOString().split("T")[0] });
  };

  const handleTrigger = async (plan: PreventivePlan) => {
    setTriggering(plan.id);
    await addTicket({
      assetId: null,
      assetName: plan.title,
      description: `[AUTO] Maintenance préventive planifiée : ${plan.description}`,
      priority: "Moyenne",
      status: "Ouvert",
      author: currentUser?.name ?? "Système",
      assignedTo: null,
    });
    setTriggering(null);
  };

  const prevMonth = () => { if (calMonth === 0) { setCalYear(y => y - 1); setCalMonth(11); } else { setCalMonth(m => m - 1); } };
  const nextMonth = () => { if (calMonth === 11) { setCalYear(y => y + 1); setCalMonth(0); } else { setCalMonth(m => m + 1); } };

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-8 md:px-8 md:py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Maintenance préventive</p>
          <h1 className="mt-1 font-serif text-3xl">Plans & Calendrier</h1>
        </div>
        <Button onClick={() => setCreateOpen(true)}><Plus className="mr-2 size-4" /> Nouveau plan</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Calendar */}
        <Card className="border-border/80 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="font-serif text-xl flex items-center gap-2">
              <CalendarDays className="size-5 text-primary" />
              {MONTHS[calMonth]} {calYear}
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={prevMonth}>‹</Button>
              <Button variant="outline" size="sm" onClick={nextMonth}>›</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 text-center">
              {DAYS_SHORT.map((d) => (
                <div key={d} className="py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{d}</div>
              ))}
              {cells.map((day, i) => {
                const hasEvents = day !== null && dayMap[day];
                return (
                  <div key={i} className={cn(
                    "relative flex min-h-[60px] flex-col rounded-xl border p-1.5 text-xs",
                    day === null ? "border-transparent" : "border-border",
                    day === now.getDate() && calMonth === now.getMonth() && calYear === now.getFullYear()
                      ? "border-primary bg-primary/5"
                      : "hover:bg-secondary/40"
                  )}>
                    {day && (
                      <>
                        <span className={cn("font-mono text-[11px]", day === now.getDate() && calMonth === now.getMonth() ? "font-bold text-primary" : "text-muted-foreground")}>{day}</span>
                        {hasEvents && (
                          <div className="mt-1 flex flex-col gap-0.5">
                            {dayMap[day].map((title, ti) => (
                              <span key={ti} className="truncate rounded bg-primary/10 px-1 py-0.5 text-[9px] font-medium text-primary leading-tight">{title}</span>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Plan list */}
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-xl">Plans actifs ({upcomingPlans.length})</h2>
          {upcomingPlans.map((plan) => {
            const isOverdue = new Date(plan.nextDate) < new Date();
            return (
              <Card key={plan.id} className={cn("border-border/80 shadow-none", isOverdue && "border-[hsl(var(--watch)/.4)] bg-[hsl(var(--watch)/.08)]")}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-tight">{plan.title}</p>
                    <Badge variant="outline" className={cn("shrink-0 rounded-full text-[9px] uppercase tracking-wider", FREQ_COLOR[plan.frequency])}>
                      {plan.frequency}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">{plan.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Prochaine échéance</p>
                      <p className={cn("mt-0.5 text-sm font-medium", isOverdue && "text-[hsl(var(--watch))]")}>
                        {isOverdue ? "⚠️ " : ""}{new Date(plan.nextDate).toLocaleDateString("fr-MA")}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" disabled={triggering === plan.id} onClick={() => handleTrigger(plan)}>
                        <Zap className="mr-1.5 size-3" />
                        {triggering === plan.id ? "…" : "Déclencher"}
                      </Button>
                      <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10" onClick={() => deletePreventivePlan(plan.id)}>
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Create Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle className="font-serif text-2xl">Nouveau plan préventif</DialogTitle></DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Titre *</label>
              <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="ex. Vérification filtres AC" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Description</label>
              <Textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={2} placeholder="Étapes à effectuer…" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Fréquence</label>
                <Select value={form.frequency} onValueChange={(v) => setForm((f) => ({ ...f, frequency: v as PreventivePlan["frequency"] }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Hebdomadaire","Bi-hebdomadaire","Mensuelle","Trimestrielle","Annuelle"].map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Prochaine date</label>
                <Input type="date" value={form.nextDate} onChange={(e) => setForm((f) => ({ ...f, nextDate: e.target.value }))} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Annuler</Button>
            <Button onClick={handleCreate} disabled={saving}>{saving ? "Création…" : "Créer le plan"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
