"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, BrainCircuit, Loader2, AlertTriangle, CheckCircle, Wrench, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

// ── Mock AI engine ────────────────────────────────────────────
type DiagResult = {
  causes: string[];
  estimatedTime: string;
  parts: string[];
  safety: string[];
  urgency: "Faible" | "Moyen" | "Élevé" | "Critique";
};

function generateDiag(text: string): DiagResult {
  const t = text.toLowerCase();
  if (t.includes("fuite") || t.includes("eau") || t.includes("tuyau")) {
    return {
      causes: ["Joint d'étanchéité défectueux", "Raccord desserré", "Corrosion interne du tuyau"],
      estimatedTime: "1h30 – 3h",
      parts: ["Joint torique 50mm", "Ruban PTFE", "Raccord laiton"],
      safety: ["Couper l'arrivée d'eau avant intervention", "Vérifier absence d'électricité à proximité"],
      urgency: "Élevé",
    };
  }
  if (t.includes("clim") || t.includes("hvac") || t.includes("froid") || t.includes("chaleur") || t.includes("climatisation")) {
    return {
      causes: ["Compresseur en surcharge thermique", "Filtre encrassé bloquant la circulation d'air", "Fuite de fluide frigorigène (R-410A)"],
      estimatedTime: "2h – 4h",
      parts: ["Filtre HVAC G4", "Fluide frigorigène R-410A (si nécessaire)", "Pressostat haute pression"],
      safety: ["Porter des EPI (gants isolants, lunettes)", "Ne pas toucher aux circuits haute pression sans certification", "Aérer la pièce avant intervention"],
      urgency: "Élevé",
    };
  }
  if (t.includes("lumière") || t.includes("ampoule") || t.includes("éclairage") || t.includes("électrique") || t.includes("disjoncteur")) {
    return {
      causes: ["Ampoule grillée (fin de vie normale)", "Mauvais contact sur le culot", "Fusible ou disjoncteur déclenché"],
      estimatedTime: "15min – 45min",
      parts: ["Ampoule LED 12W E27", "Fusible 16A si nécessaire"],
      safety: ["Couper le disjoncteur correspondant avant remplacement", "Utiliser un vérificateur de tension"],
      urgency: "Faible",
    };
  }
  if (t.includes("ascenseur") || t.includes("élévateur") || t.includes("moteur")) {
    return {
      causes: ["Surchauffe du moteur principal (charge excessive)", "Défaillance du variateur de fréquence", "Court-circuit dans le tableau de commande"],
      estimatedTime: "4h – 8h (+ attente pièces fournisseur)",
      parts: ["Contacteur électrique Otis", "Sonde de température moteur", "Câble de commande blindé"],
      safety: ["ARRÊT D'URGENCE obligatoire avant intervention", "Signaler l'ascenseur Hors Service", "Contacter le prestataire Otis certifié"],
      urgency: "Critique",
    };
  }
  if (t.includes("pompe") || t.includes("piscine") || t.includes("filtration")) {
    return {
      causes: ["Impulseur de pompe obstrué par des débris", "Roulements à billes usés", "Vanne de refoulement bloquée"],
      estimatedTime: "1h – 2h30",
      parts: ["Impulseur de remplacement 3\" pouces", "Kit de roulements à billes", "Huile hydraulique"],
      safety: ["Couper l'alimentation électrique de la pompe", "Vider partiellement le bassin si nécessaire"],
      urgency: "Moyen",
    };
  }
  // Default generic response
  return {
    causes: ["Défaut mécanique non identifié", "Usure normale des composants", "Mauvais entretien préventif"],
    estimatedTime: "1h – 3h (diagnostic préalable requis)",
    parts: ["À déterminer après inspection sur site"],
    safety: ["Mettre l'équipement hors tension avant toute intervention", "Porter les EPI appropriés"],
    urgency: "Moyen",
  };
}

const urgencyColor = {
  Faible: "state-neutral",
  Moyen: "state-watch",
  Élevé: "priority-high border border-[hsl(23_65%_38%_/.35)]",
  Critique: "state-critical",
};

interface Message {
  id: string;
  type: "user" | "ai";
  text?: string;
  diag?: DiagResult;
  timestamp: Date;
}

export default function AiPage() {
  const { currentUser } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      type: "ai",
      text: "👋 Bonjour ! Je suis votre assistant de diagnostic maintenance. Décrivez la panne ou le problème observé et je vous proposerai une analyse avec les causes probables, le temps estimé et les pièces nécessaires.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: Message = { id: Date.now().toString(), type: "user", text, timestamp: new Date() };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);
    // Simulate AI processing delay
    await new Promise((r) => setTimeout(r, 1800));
    const diag = generateDiag(text);
    const aiMsg: Message = { id: (Date.now() + 1).toString(), type: "ai", diag, timestamp: new Date() };
    setMessages((m) => [...m, aiMsg]);
    setLoading(false);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Header */}
      <div className="shrink-0 border-b border-border bg-background px-5 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <BrainCircuit className="size-5" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-medium">Assistant IA de diagnostic</h1>
            <p className="text-xs text-muted-foreground">Alimenté par une analyse contextuelle intelligente</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-5">
          {messages.map((msg) => (
            <div key={msg.id} className={cn("flex", msg.type === "user" ? "justify-end" : "justify-start")}>
              {msg.type === "user" ? (
                <div className="max-w-lg rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm text-primary-foreground">
                  {msg.text}
                </div>
              ) : msg.text ? (
                <div className="max-w-lg rounded-2xl rounded-bl-sm border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground shadow-sm">
                  {msg.text}
                </div>
              ) : msg.diag ? (
                <div className="w-full max-w-2xl rounded-2xl rounded-bl-sm border border-border bg-background p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BrainCircuit className="size-4 text-primary" />
                      <span className="text-sm font-semibold">Rapport de diagnostic IA</span>
                    </div>
                    <Badge variant="outline" className={cn("rounded-full text-[10px] uppercase tracking-wider", urgencyColor[msg.diag.urgency])}>
                      Urgence : {msg.diag.urgency}
                    </Badge>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        <AlertTriangle className="size-3" /> Causes probables
                      </div>
                      <ul className="space-y-1.5">
                        {msg.diag.causes.map((c, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="mt-0.5 shrink-0 font-mono text-[10px] text-muted-foreground">{i + 1}.</span>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div>
                        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                          <Clock className="size-3" /> Temps estimé
                        </div>
                        <p className="text-sm font-medium">{msg.diag.estimatedTime}</p>
                      </div>
                      <div>
                        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                          <Wrench className="size-3" /> Pièces suggérées
                        </div>
                        <ul className="space-y-1">
                          {msg.diag.parts.map((p, i) => (
                            <li key={i} className="text-sm">• {p}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-[hsl(var(--watch)/.35)] bg-[hsl(var(--watch)/.10)] px-4 py-3">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[hsl(var(--watch))]">
                      <CheckCircle className="size-3" /> Consignes de sécurité
                    </div>
                    <ul className="space-y-1">
                      {msg.diag.safety.map((s, i) => (
                        <li key={i} className="text-xs text-[hsl(35_61%_28%)]">⚠️ {s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border bg-background px-4 py-3 text-sm text-muted-foreground shadow-sm">
                <Loader2 className="size-4 animate-spin" />
                Analyse en cours…
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className="shrink-0 border-t border-border bg-background px-5 py-4 md:px-8">
        <div className="mx-auto flex max-w-3xl gap-3">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Décrivez la panne : ex. 'Le HVAC du 2ème étage souffle de l'air chaud et fait un bruit anormal'"
            rows={2}
            className="resize-none"
          />
          <Button onClick={handleSend} disabled={loading || !input.trim()} className="self-end px-4">
            {loading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          </Button>
        </div>
        <p className="mx-auto mt-2 max-w-3xl text-center text-[10px] text-muted-foreground">
          Appuyez sur Entrée pour envoyer · Shift+Entrée pour une nouvelle ligne
        </p>
      </div>
    </div>
  );
}
