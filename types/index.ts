export type UserRole = "Manager" | "Technicien" | "Réception" | "Inventaire" | "Admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  password: string;
}

export interface AssetHistory {
  id: string;
  date: string;
  action: string;
  user: string;
  details: string;
}

export interface Asset {
  id: string;
  name: string;
  category: string;
  location: string;
  status: "Operational" | "Maintenance" | "Offline";
  brand: string;
  model: string;
  installDate: string;
  warrantyEnd: string;
  icon: string;
  history: AssetHistory[];
}

export interface TicketComment {
  id: string;
  user: string;
  text: string;
  date: string;
}

export type TicketStatus = "Ouvert" | "Assigné" | "En cours" | "Résolu" | "Clôturé";
export type TicketPriority = "Basse" | "Moyenne" | "Haute" | "Critique";

export interface TicketReport {
  resolvedAt: string;
  resolvedBy: string;
  notes: string;
  partsUsed: { name: string; qty: number }[];
}

export interface Ticket {
  id: string;
  assetId: string | null;
  assetName: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  date: string;
  author: string;
  assignedTo: string | null;
  photoBefore?: string | null;
  photoAfter?: string | null;
  comments: TicketComment[];
  report?: TicketReport | null;
}

export interface InventoryMovement {
  id: string;
  date: string;
  type: "Entrée" | "Sortie";
  quantity: number;
  reason: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minThreshold: number;
  vendor: string;
  price: number;
  history: InventoryMovement[];
}

export interface PreventivePlan {
  id: string;
  title: string;
  category: string;
  description: string;
  frequency: "Hebdomadaire" | "Bi-hebdomadaire" | "Mensuelle" | "Trimestrielle" | "Annuelle";
  nextDate: string;
}

export interface Vendor {
  id: string;
  name: string;
  service: string;
  contact: string;
  email: string;
  phone: string;
  budgetUsed: number;
}

export interface AiMessage {
  id: string;
  type: "user" | "ai";
  text: string;
  timestamp: string;
  ticketId?: string;
}
