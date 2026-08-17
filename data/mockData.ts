import type { User, Asset, Ticket, InventoryItem, PreventivePlan, Vendor } from "@/types";

export const mockUsers: User[] = [
  { id: "U-1", name: "Amira Benzegouta", email: "amira@bouchra.com", role: "Manager",    avatar: "AB", password: "1234" },
  { id: "U-2", name: "Youssef Alaoui",   email: "youssef@bouchra.com", role: "Technicien", avatar: "YA", password: "1234" },
  { id: "U-3", name: "Fatima Zohra",     email: "fatima@bouchra.com",  role: "Réception",  avatar: "FZ", password: "1234" },
  { id: "U-4", name: "Karim Bennani",    email: "karim@bouchra.com",   role: "Inventaire", avatar: "KB", password: "1234" },
  { id: "U-5", name: "System Admin",     email: "admin@bouchra.com",   role: "Admin",      avatar: "SA", password: "1234" },
];

export const mockAssets: Asset[] = [
  {
    id: "EQ-1048", name: "Commercial Dishwasher", category: "Kitchen",
    location: "Kitchen · North Wing", status: "Operational",
    brand: "Hobart", model: "LXiH-2", installDate: "2024-03-12", warrantyEnd: "2026-03-12",
    icon: "DW",
    history: [
      { id: "H-1", date: "2026-05-10", action: "Inspection",  user: "Youssef Alaoui", details: "Routine sanitation check completed successfully." },
      { id: "H-2", date: "2026-02-14", action: "Repair",      user: "Youssef Alaoui", details: "Replaced drain hose assembly due to minor leaks." },
    ],
  },
  {
    id: "EQ-1042", name: "HVAC Unit 03", category: "Climate",
    location: "Guest Rooms · Floor 2", status: "Maintenance",
    brand: "Carrier", model: "WeatherMaker 50TC", installDate: "2023-06-15", warrantyEnd: "2028-06-15",
    icon: "HV",
    history: [
      { id: "H-3", date: "2026-08-16", action: "Status Change", user: "Amira Benzegouta", details: "Moved to Maintenance due to cooling complaints from guests on floor 2." },
    ],
  },
  {
    id: "EQ-1037", name: "Industrial Washer", category: "Laundry",
    location: "Laundry · Ground Floor", status: "Operational",
    brand: "Milnor", model: "30022VRJ", installDate: "2022-11-20", warrantyEnd: "2025-11-20",
    icon: "IW",
    history: [],
  },
  {
    id: "EQ-1031", name: "Pool Filtration System", category: "Wellness",
    location: "Wellness · Exterior", status: "Operational",
    brand: "Pentair", model: "IntelliFlo3 VSF", installDate: "2024-05-01", warrantyEnd: "2027-05-01",
    icon: "PF",
    history: [
      { id: "H-4", date: "2026-06-11", action: "Maintenance", user: "Youssef Alaoui", details: "Backwash cycle run, pump impeller cleaned." },
    ],
  },
  {
    id: "EQ-1026", name: "Elevator Motor B", category: "Facilities",
    location: "Service Core · East", status: "Offline",
    brand: "Otis", model: "SkyMotion H-30", installDate: "2021-08-10", warrantyEnd: "2026-08-10",
    icon: "EM",
    history: [
      { id: "H-5", date: "2026-06-10", action: "Shutdown", user: "Youssef Alaoui", details: "Controller short circuit, waiting for replacement parts from Otis." },
    ],
  },
  {
    id: "EQ-1010", name: "Main Boiler", category: "Facilities",
    location: "Basement · Room 04", status: "Operational",
    brand: "Lochinvar", model: "Crest FBN2001", installDate: "2020-04-18", warrantyEnd: "2025-04-18",
    icon: "MB",
    history: [],
  },
  {
    id: "EQ-1005", name: "Generator Backup", category: "Electrical",
    location: "Basement · Room 01", status: "Operational",
    brand: "Cummins", model: "C100D5e", installDate: "2019-09-01", warrantyEnd: "2024-09-01",
    icon: "GB",
    history: [
      { id: "H-6", date: "2026-04-20", action: "Test run", user: "Youssef Alaoui", details: "Monthly 30-minute load test. Passed without issues." },
    ],
  },
];

export const mockTickets: Ticket[] = [
  {
    id: "TK-2042", assetId: "EQ-1042", assetName: "HVAC Unit 03",
    description: "Le climatiseur souffle de l'air chaud dans les chambres du 2ème étage. Plusieurs plaintes reçues.",
    priority: "Haute", status: "En cours",
    date: "2026-08-16T10:00:00Z", author: "Fatima Zohra", assignedTo: "Youssef Alaoui",
    comments: [
      { id: "C-1", user: "Fatima Zohra",   text: "Client de la 204 signale que le bruit est aussi excessif.", date: "2026-08-16T10:15:00Z" },
      { id: "C-2", user: "Youssef Alaoui", text: "Je vais vérifier le compresseur cet après-midi.", date: "2026-08-16T11:30:00Z" },
    ],
  },
  {
    id: "TK-2048", assetId: "EQ-1026", assetName: "Elevator Motor B",
    description: "Moteur en surchauffe constante. L'ascenseur s'arrête de manière abrupte entre les étages.",
    priority: "Critique", status: "Ouvert",
    date: "2026-08-17T08:30:00Z", author: "Amira Benzegouta", assignedTo: null,
    comments: [],
  },
  {
    id: "TK-2035", assetId: "EQ-1048", assetName: "Commercial Dishwasher",
    description: "Fuite d'eau détectée sous l'appareil au moment de la vidange.",
    priority: "Moyenne", status: "Résolu",
    date: "2026-08-15T09:00:00Z", author: "Karim Bennani", assignedTo: "Youssef Alaoui",
    photoBefore: "https://images.unsplash.com/photo-1585837554808-a117932b24f5?w=500&auto=format&fit=crop",
    photoAfter:  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop",
    comments: [
      { id: "C-3", user: "Youssef Alaoui", text: "Le joint était usé. Remplacé par un neuf provenant du stock.", date: "2026-08-15T10:30:00Z" },
    ],
    report: {
      resolvedAt: "2026-08-15T11:00:00Z",
      resolvedBy: "Youssef Alaoui",
      notes: "Joint torique d'évacuation usé remplacé par un neuf. Test d'étanchéité OK.",
      partsUsed: [{ name: "Joint torique 50mm", qty: 1 }],
    },
  },
  {
    id: "TK-2020", assetId: "EQ-1031", assetName: "Pool Filtration System",
    description: "Le débit de la pompe semble réduit. L'eau du bassin tarde à être recyclée.",
    priority: "Basse", status: "Assigné",
    date: "2026-08-14T14:00:00Z", author: "Amira Benzegouta", assignedTo: "Youssef Alaoui",
    comments: [],
  },
  {
    id: "TK-2010", assetId: null, assetName: "Chambre 308",
    description: "Ampoule LED grillée au dessus du bureau. Le client ne peut pas travailler le soir.",
    priority: "Basse", status: "Clôturé",
    date: "2026-08-13T16:00:00Z", author: "Fatima Zohra", assignedTo: "Youssef Alaoui",
    comments: [
      { id: "C-4", user: "Youssef Alaoui", text: "Remplacé avec une LED 12W E27 du stock.", date: "2026-08-13T17:00:00Z" },
    ],
    report: {
      resolvedAt: "2026-08-13T17:00:00Z",
      resolvedBy: "Youssef Alaoui",
      notes: "Remplacement ampoule effectué en 5 minutes.",
      partsUsed: [{ name: "Ampoule LED 12W E27", qty: 1 }],
    },
  },
];

export const mockInventory: InventoryItem[] = [
  {
    id: "INV-001", name: "Filtre HVAC Carrier", category: "Climatisation",
    quantity: 12, minThreshold: 5, vendor: "Carrier Maroc", price: 350,
    history: [
      { id: "M-1", date: "2026-08-10", type: "Entrée",  quantity: 10, reason: "Achat de réapprovisionnement" },
      { id: "M-2", date: "2026-07-15", type: "Sortie",  quantity: 2,  reason: "Maintenance préventive HVAC étage 2" },
    ],
  },
  {
    id: "INV-002", name: "Joint torique 50mm", category: "Plomberie",
    quantity: 3, minThreshold: 10, vendor: "Plombix SA", price: 45,
    history: [
      { id: "M-3", date: "2026-08-15", type: "Sortie", quantity: 1, reason: "Ticket TK-2035 — lave-vaisselle EQ-1048" },
      { id: "M-4", date: "2026-05-01", type: "Entrée", quantity: 20, reason: "Commande initiale" },
    ],
  },
  {
    id: "INV-003", name: "Ampoule LED 12W E27", category: "Électricité",
    quantity: 54, minThreshold: 20, vendor: "Sotelux", price: 25,
    history: [
      { id: "M-5", date: "2026-08-13", type: "Sortie", quantity: 1, reason: "Chambre 308 — Ticket TK-2010" },
    ],
  },
  {
    id: "INV-004", name: "Contacteur électrique Otis", category: "Électricité",
    quantity: 1, minThreshold: 2, vendor: "Otis Parts", price: 1250,
    history: [],
  },
  {
    id: "INV-005", name: "Huile hydraulique 10L", category: "Mécanique",
    quantity: 8, minThreshold: 3, vendor: "Total Maroc", price: 480,
    history: [
      { id: "M-6", date: "2026-06-12", type: "Entrée", quantity: 8, reason: "Réassort stock général" },
    ],
  },
];

export const mockPreventivePlans: PreventivePlan[] = [
  {
    id: "PP-001", title: "Nettoyage des filtres de climatisation", category: "Climate",
    description: "Nettoyer les filtres à poussière de tous les splits et unités HVAC du 2ème étage.",
    frequency: "Bi-hebdomadaire", nextDate: "2026-08-24",
  },
  {
    id: "PP-002", title: "Détartrage du boiler principal", category: "Facilities",
    description: "Détartrage préventif des thermoplongeurs pour éviter le surcoût de consommation.",
    frequency: "Trimestrielle", nextDate: "2026-09-15",
  },
  {
    id: "PP-003", title: "Vérification des freins d'ascenseur", category: "Facilities",
    description: "Contrôle annuel réglementaire de la sécurité des câbles et freins de l'ascenseur.",
    frequency: "Annuelle", nextDate: "2026-10-05",
  },
  {
    id: "PP-004", title: "Test mensuel du groupe électrogène", category: "Electrical",
    description: "Test de charge de 30 minutes pour s'assurer du bon démarrage et maintien de la puissance.",
    frequency: "Mensuelle", nextDate: "2026-09-01",
  },
];

export const mockVendors: Vendor[] = [
  { id: "V-1", name: "Otis Maroc",   service: "Maintenance Ascenseurs",  contact: "M. Alaoui",    email: "contact@otis.ma",      phone: "+212 5 22 45 45 45", budgetUsed: 15400 },
  { id: "V-2", name: "Carrier Maroc", service: "Climatisation & Froid",   contact: "Mme. Benkirane", email: "service@carrier.ma", phone: "+212 5 22 80 80 80", budgetUsed: 8900  },
  { id: "V-3", name: "Plombix SA",   service: "Plomberie & Chauffage",   contact: "M. Karim",     email: "info@plombix.com",     phone: "+212 5 24 33 22 11", budgetUsed: 4200  },
];
