"use client";

import React from "react";
import { Building2, Mail, Phone, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useApp } from "@/context/AppContext";

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "#6366f1", "#f59e0b", "#10b981"];

export default function VendorsPage() {
  const { vendors } = useApp();
  const totalBudget = vendors.reduce((s, v) => s + v.budgetUsed, 0);

  const pieData = vendors.map((v, i) => ({
    name: v.name,
    value: v.budgetUsed,
    color: COLORS[i % COLORS.length],
  }));

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-8 md:px-8 md:py-10">
      <div className="mb-8">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Prestataires</p>
        <h1 className="mt-1 font-serif text-3xl">Fournisseurs & Budget</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Vendor cards */}
        <div className="flex flex-col gap-4">
          {vendors.map((vendor) => (
            <Card key={vendor.id} className="border-border/80 shadow-none">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-secondary">
                      <Building2 className="size-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{vendor.name}</p>
                      <p className="text-xs text-muted-foreground">{vendor.service}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Budget consommé</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-foreground">
                      {vendor.budgetUsed.toLocaleString("fr-MA")} MAD
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {Math.round((vendor.budgetUsed / totalBudget) * 100)}% du total
                    </p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <User className="size-3.5 shrink-0" />
                    {vendor.contact}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Phone className="size-3.5 shrink-0" />
                    <a href={`tel:${vendor.phone}`} className="hover:text-foreground transition-colors truncate">
                      {vendor.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Mail className="size-3.5 shrink-0" />
                    <a href={`mailto:${vendor.email}`} className="hover:text-foreground transition-colors truncate">
                      {vendor.email}
                    </a>
                  </div>
                </div>
                {/* Mini budget bar */}
                <div className="mt-4">
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${(vendor.budgetUsed / totalBudget) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Budget pie chart */}
        <div className="flex flex-col gap-5">
          <Card className="border-border/80 shadow-none">
            <CardContent className="p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Répartition</p>
              <p className="mt-1 font-serif text-xl">Budget maintenance</p>
              <div className="relative mx-auto mt-4 h-48 max-w-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" innerRadius={55} outerRadius={75} paddingAngle={4}>
                      {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(v: number) => [`${v.toLocaleString("fr-MA")} MAD`]} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-serif text-lg font-bold">{(totalBudget / 1000).toFixed(0)}k</span>
                  <span className="text-[9px] uppercase tracking-widest text-muted-foreground">MAD total</span>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {pieData.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2">
                      <i className="size-2 rounded-full" style={{ background: item.color }} />
                      {item.name}
                    </span>
                    <span className="font-mono text-muted-foreground">{item.value.toLocaleString("fr-MA")} MAD</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/80 shadow-none">
            <CardContent className="p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Résumé</p>
              <p className="mt-3 font-serif text-3xl">{totalBudget.toLocaleString("fr-MA")} MAD</p>
              <p className="text-xs text-muted-foreground">Dépenses prestataires — Année 2026</p>
              <div className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
                {vendors.length} prestataires actifs
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
