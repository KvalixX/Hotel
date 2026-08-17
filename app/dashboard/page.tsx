"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CircleAlert, CircleCheck, ClipboardList, Gauge, Package, Wrench } from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

const monthlyTickets = [
  { month: "Mars", tickets: 8 },
  { month: "Avr",  tickets: 14 },
  { month: "Mai",  tickets: 11 },
  { month: "Juin", tickets: 19 },
  { month: "Juil", tickets: 9  },
  { month: "Août", tickets: 5  },
];

export default function DashboardPage() {
  const { assets, tickets, inventory, currentUser } = useApp();

  const operational = assets.filter((a) => a.status === "Operational").length;
  const maintenance  = assets.filter((a) => a.status === "Maintenance").length;
  const offline      = assets.filter((a) => a.status === "Offline").length;

  const openTickets    = tickets.filter((t) => t.status === "Ouvert").length;
  const criticalTickets = tickets.filter((t) => t.priority === "Critique" && t.status !== "Clôturé").length;
  const lowStockItems  = inventory.filter((i) => i.quantity < i.minThreshold).length;

  const statusData = [
    { name: "Opérationnel", value: operational, color: "hsl(var(--healthy))" },
    { name: "Maintenance",  value: maintenance,  color: "hsl(var(--watch))" },
    { name: "Hors service", value: offline,       color: "hsl(var(--critical))" },
  ];

  const recentTickets = [...tickets]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-8 md:px-8 md:py-10">
      {/* Page header */}
      <div className="mb-8">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Vue d'ensemble</p>
        <h1 className="mt-1 font-serif text-3xl md:text-4xl">
          Bonjour, {currentUser?.name.split(" ")[0] ?? ""}. 👋
        </h1>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total actifs",        value: assets.length,    detail: `${operational} opérationnels`, icon: Wrench },
          { label: "Tickets ouverts",     value: openTickets,      detail: `${criticalTickets} critiques`, icon: ClipboardList },
          { label: "Stock critique",      value: lowStockItems,    detail: "articles sous le seuil",       icon: Package },
          { label: "Taux opérationnel",   value: `${Math.round((operational / (assets.length || 1)) * 100)}%`, detail: "actifs en bon état", icon: Gauge },
        ].map(({ label, value, detail, icon: Icon }) => (
          <Card key={label} className="border-border/80 shadow-none">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
                <Icon className="size-4 text-primary" />
              </div>
              <p className="mt-4 font-serif text-4xl">{value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.5fr_.8fr]">
        <Card className="border-border/80 shadow-none">
          <CardHeader>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Évolution</p>
            <CardTitle className="mt-1 font-serif text-2xl">Tickets par mois</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyTickets} barGap={8}>
                  <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                  <Tooltip cursor={{ fill: "hsl(var(--secondary))" }} />
                  <Bar dataKey="tickets" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 shadow-none">
          <CardHeader>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Répartition</p>
            <CardTitle className="mt-1 font-serif text-2xl">État des actifs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative mx-auto h-40 max-w-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusData} dataKey="value" innerRadius={50} outerRadius={70} paddingAngle={4}>
                    {statusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif text-2xl">{assets.length}</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">actifs</span>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              {statusData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <i className="size-2 rounded-full" style={{ background: item.color }} />
                    {item.name}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent tickets + alerts */}
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.5fr_.8fr]">
        <Card className="border-border/80 shadow-none">
          <CardHeader className="flex flex-row items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Activité récente</p>
              <CardTitle className="mt-1 font-serif text-2xl">Derniers tickets</CardTitle>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/tickets">Voir tout <ArrowRight className="ml-1 size-3" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {recentTickets.map((ticket) => (
                <Link key={ticket.id} href={`/dashboard/tickets`} className="flex items-center justify-between rounded-xl p-3 hover:bg-secondary/60 transition-colors">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{ticket.assetName}</span>
                    <span className="truncate text-xs text-muted-foreground max-w-xs">{ticket.description}</span>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <PriorityBadge priority={ticket.priority} />
                    <StatusBadge status={ticket.status} />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-5">
          {/* Low stock alerts */}
          {lowStockItems > 0 && (
            <Card className="border-destructive/30 bg-destructive/5 shadow-none">
              <CardContent className="p-5">
                <div className="flex items-center gap-2">
                  <CircleAlert className="size-4 text-destructive" />
                  <p className="text-sm font-semibold text-destructive">Stock critique</p>
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {inventory.filter((i) => i.quantity < i.minThreshold).map((i) => (
                    <div key={i.id} className="flex items-center justify-between text-xs">
                      <span>{i.name}</span>
                      <span className="font-mono text-destructive">{i.quantity}/{i.minThreshold}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="mt-4 w-full text-xs" asChild>
                  <Link href="/dashboard/inventory">Gérer l'inventaire</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          <Card className="border-primary bg-primary text-primary-foreground shadow-none">
            <CardContent className="p-6">
              <p className="text-[10px] uppercase tracking-widest opacity-65">Résumé</p>
              <p className="mt-4 font-serif text-2xl">
                {criticalTickets === 0 ? "Tout est sous contrôle." : `${criticalTickets} ticket${criticalTickets > 1 ? "s" : ""} critique${criticalTickets > 1 ? "s" : ""} en attente.`}
              </p>
              <p className="mt-2 text-sm leading-6 text-primary-foreground/70">
                {criticalTickets === 0
                  ? "Aucun incident critique détecté aujourd'hui."
                  : "Assignez un technicien dès que possible."}
              </p>
              <Button asChild variant="secondary" size="sm" className="mt-4">
                <Link href="/dashboard/tickets">Voir les tickets <ArrowRight className="ml-1 size-3" /></Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge variant="outline" className={cn("rounded-full font-mono text-[9px] uppercase tracking-wider px-2",
      status === "Ouvert"    && "ticket-open",
      status === "En cours"  && "ticket-progress",
      status === "Résolu"    && "ticket-resolved",
      status === "Clôturé"   && "ticket-closed",
      status === "Assigné"   && "ticket-assigned",
    )}>
      {status}
    </Badge>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  return (
    <Badge variant="outline" className={cn("rounded-full font-mono text-[9px] uppercase tracking-wider px-2",
      priority === "Critique" && "priority-critical border border-[hsl(var(--critical)/.35)]",
      priority === "Haute"    && "priority-high border border-[hsl(23_65%_38%_/.35)]",
      priority === "Moyenne"  && "priority-medium border border-[hsl(var(--watch)/.35)]",
      priority === "Basse"    && "priority-low border border-[hsl(var(--ticket-closed)/.30)]",
    )}>
      {priority}
    </Badge>
  );
}
