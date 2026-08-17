"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { User, Asset, Ticket, InventoryItem, PreventivePlan, Vendor, TicketStatus, AiMessage } from "@/types";
import {
  mockUsers, mockAssets, mockTickets, mockInventory,
  mockPreventivePlans, mockVendors,
} from "@/data/mockData";

// ──────────────────────────────────────────────────
// Context shape
// ──────────────────────────────────────────────────
interface AppContextValue {
  // Auth
  currentUser: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;

  // Assets
  assets: Asset[];
  addAsset: (asset: Omit<Asset, "id" | "history">) => Promise<void>;
  updateAsset: (id: string, data: Partial<Asset>) => Promise<void>;
  deleteAsset: (id: string) => Promise<void>;

  // Tickets
  tickets: Ticket[];
  addTicket: (ticket: Omit<Ticket, "id" | "date" | "comments" | "report">) => Promise<string>;
  updateTicketStatus: (id: string, status: TicketStatus, report?: Ticket["report"]) => Promise<void>;
  addTicketComment: (ticketId: string, text: string) => Promise<void>;
  updateTicketPhoto: (ticketId: string, field: "photoBefore" | "photoAfter", url: string) => Promise<void>;

  // Inventory
  inventory: InventoryItem[];
  addInventoryItem: (item: Omit<InventoryItem, "id" | "history">) => Promise<void>;
  updateInventoryItem: (id: string, data: Partial<InventoryItem>) => Promise<void>;
  adjustStock: (id: string, delta: number, reason: string, type: "Entrée" | "Sortie") => Promise<void>;

  // Preventive plans
  preventivePlans: PreventivePlan[];
  addPreventivePlan: (plan: Omit<PreventivePlan, "id">) => Promise<void>;
  deletePreventivePlan: (id: string) => Promise<void>;

  // Vendors
  vendors: Vendor[];

  // AI
  aiMessages: AiMessage[];
  addAiMessage: (msg: Omit<AiMessage, "id" | "timestamp">) => void;

  // Loading
  loading: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

// ──────────────────────────────────────────────────
// Helper: simulate async API delay
// ──────────────────────────────────────────────────
const delay = (ms = 500) => new Promise((res) => setTimeout(res, ms));
const genId = (prefix: string) => `${prefix}-${Date.now()}`;

// ──────────────────────────────────────────────────
// Provider
// ──────────────────────────────────────────────────
export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [preventivePlans, setPreventivePlans] = useState<PreventivePlan[]>(mockPreventivePlans);
  const [vendors] = useState<Vendor[]>(mockVendors);
  const [aiMessages, setAiMessages] = useState<AiMessage[]>([]);
  const [loading, setLoading] = useState(false);

  // Restore session from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("bouchra_user");
    if (stored) setCurrentUser(JSON.parse(stored));
  }, []);

  // ── Auth ─────────────────────────────────────────
  const login = async (email: string, _password: string) => {
    setLoading(true);
    await delay(800);
    const user = mockUsers.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) { setLoading(false); throw new Error("Utilisateur introuvable."); }
    setCurrentUser(user);
    localStorage.setItem("bouchra_user", JSON.stringify(user));
    setLoading(false);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("bouchra_user");
  };

  // ── Assets ────────────────────────────────────────
  const addAsset = async (asset: Omit<Asset, "id" | "history">) => {
    await delay();
    const newAsset: Asset = { ...asset, id: genId("EQ"), history: [] };
    setAssets((prev) => [newAsset, ...prev]);
  };

  const updateAsset = async (id: string, data: Partial<Asset>) => {
    await delay();
    setAssets((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...data } : a))
    );
  };

  const deleteAsset = async (id: string) => {
    await delay();
    setAssets((prev) => prev.filter((a) => a.id !== id));
  };

  // ── Tickets ───────────────────────────────────────
  const addTicket = async (ticket: Omit<Ticket, "id" | "date" | "comments" | "report">): Promise<string> => {
    await delay();
    const id = genId("TK");
    const newTicket: Ticket = {
      ...ticket,
      id,
      date: new Date().toISOString(),
      comments: [],
      report: null,
    };
    setTickets((prev) => [newTicket, ...prev]);
    // Also append to asset history
    if (ticket.assetId) {
      setAssets((prev) =>
        prev.map((a) =>
          a.id === ticket.assetId
            ? {
                ...a,
                history: [
                  { id: genId("H"), date: new Date().toISOString().split("T")[0], action: "Ticket créé", user: ticket.author, details: ticket.description },
                  ...a.history,
                ],
              }
            : a
        )
      );
    }
    return id;
  };

  const updateTicketStatus = async (id: string, status: TicketStatus, report?: Ticket["report"]) => {
    await delay();
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, ...(report ? { report } : {}) } : t))
    );
  };

  const addTicketComment = async (ticketId: string, text: string) => {
    await delay(300);
    if (!currentUser) return;
    const comment = { id: genId("C"), user: currentUser.name, text, date: new Date().toISOString() };
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, comments: [...t.comments, comment] } : t))
    );
  };

  const updateTicketPhoto = async (ticketId: string, field: "photoBefore" | "photoAfter", url: string) => {
    await delay(300);
    setTickets((prev) => prev.map((t) => (t.id === ticketId ? { ...t, [field]: url } : t)));
  };

  // ── Inventory ─────────────────────────────────────
  const addInventoryItem = async (item: Omit<InventoryItem, "id" | "history">) => {
    await delay();
    setInventory((prev) => [{ ...item, id: genId("INV"), history: [] }, ...prev]);
  };

  const updateInventoryItem = async (id: string, data: Partial<InventoryItem>) => {
    await delay();
    setInventory((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)));
  };

  const adjustStock = async (id: string, delta: number, reason: string, type: "Entrée" | "Sortie") => {
    await delay();
    setInventory((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              quantity: Math.max(0, i.quantity + delta),
              history: [
                { id: genId("M"), date: new Date().toISOString().split("T")[0], type, quantity: Math.abs(delta), reason },
                ...i.history,
              ],
            }
          : i
      )
    );
  };

  // ── Preventive Plans ──────────────────────────────
  const addPreventivePlan = async (plan: Omit<PreventivePlan, "id">) => {
    await delay();
    setPreventivePlans((prev) => [{ ...plan, id: genId("PP") }, ...prev]);
  };

  const deletePreventivePlan = async (id: string) => {
    await delay();
    setPreventivePlans((prev) => prev.filter((p) => p.id !== id));
  };

  // ── AI ────────────────────────────────────────────
  const addAiMessage = (msg: Omit<AiMessage, "id" | "timestamp">) => {
    setAiMessages((prev) => [
      ...prev,
      { ...msg, id: genId("AI"), timestamp: new Date().toISOString() },
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser, login, logout,
        assets, addAsset, updateAsset, deleteAsset,
        tickets, addTicket, updateTicketStatus, addTicketComment, updateTicketPhoto,
        inventory, addInventoryItem, updateInventoryItem, adjustStock,
        preventivePlans, addPreventivePlan, deletePreventivePlan,
        vendors,
        aiMessages, addAiMessage,
        loading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// ──────────────────────────────────────────────────
// Hook
// ──────────────────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within <AppProvider>");
  return ctx;
}
