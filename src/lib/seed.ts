import type { Client } from "./types";

export const SEED: Client[] = [
  { id: "u1",  name: "Acme Corp",           email: "contact@acme.com",        segment: "Enterprise", status: "Active",   startDate: "2023-01-14", totalSpent: 45248, transactions: 13, lastActive: "2026-03-03" },
  { id: "u2",  name: "TechStart Inc",       email: "admin@techstart.io",      segment: "Startup",    status: "Active",   startDate: "2023-03-09", totalSpent: 920,   transactions: 3,  lastActive: "2026-02-23" },
  { id: "u3",  name: "John Doe Designs",    email: "john@doe.design",         segment: "Individual", status: "Active",   startDate: "2023-05-21", totalSpent: 783,   transactions: 3,  lastActive: "2026-02-22" },
  { id: "u4",  name: "Global Logistics",    email: "info@glogistics.com",     segment: "Enterprise", status: "Active",   startDate: "2022-11-04", totalSpent: 48693, transactions: 13, lastActive: "2026-02-15" },
  { id: "u5",  name: "FastFood Chain",      email: "supply@fastfood.com",     segment: "SME",        status: "Inactive", startDate: "2023-02-17", totalSpent: 1681,  transactions: 7,  lastActive: "2025-12-18" },
  { id: "u6",  name: "Crypto Bros",         email: "moon@crypto.com",         segment: "Startup",    status: "Active",   startDate: "2023-07-31", totalSpent: 799,   transactions: 3,  lastActive: "2026-02-26" },
  { id: "u7",  name: "Sarah Smith",         email: "sarah@smith.com",         segment: "Individual", status: "Active",   startDate: "2023-09-11", totalSpent: 1097,  transactions: 3,  lastActive: "2026-02-19" },
  { id: "u8",  name: "MegaCorp",            email: "it@megacorp.com",         segment: "Enterprise", status: "Active",   startDate: "2021-06-29", totalSpent: 55946, transactions: 15, lastActive: "2026-02-12" },
  { id: "u9",  name: "DevShop Agency",      email: "team@devshop.co",         segment: "SME",        status: "Active",   startDate: "2023-04-19", totalSpent: 2193,  transactions: 7,  lastActive: "2026-02-23" },
  { id: "u10", name: "FinTech Innovations", email: "contact@fintech-inn.com", segment: "Startup",    status: "Active",   startDate: "2023-07-04", totalSpent: 842,   transactions: 3,  lastActive: "2026-02-09" },
  { id: "u11", name: "Maria Garcia",        email: "maria@garcia.com",        segment: "Individual", status: "Active",   startDate: "2023-09-30", totalSpent: 689,   transactions: 3,  lastActive: "2026-02-17" },
  { id: "u12", name: "RetailPro Systems",   email: "sales@retailpro.com",     segment: "Enterprise", status: "Active",   startDate: "2022-03-21", totalSpent: 60411, transactions: 14, lastActive: "2025-12-18" },
  { id: "u13", name: "Green Energy Co",     email: "info@greenenergy.com",    segment: "SME",        status: "Active",   startDate: "2023-06-14", totalSpent: 1850,  transactions: 8,  lastActive: "2026-02-22" },
  { id: "u14", name: "Healthcare Plus",     email: "admin@healthcareplus.com",segment: "Enterprise", status: "Active",   startDate: "2022-01-17", totalSpent: 43694, transactions: 13, lastActive: "2025-12-17" },
  { id: "u15", name: "RoboTech Startup",    email: "hello@robotech.io",       segment: "Startup",    status: "Active",   startDate: "2023-10-13", totalSpent: 987,   transactions: 3,  lastActive: "2026-02-21" },
];

export const EDITABLE_IDS = new Set(["u1", "u2", "u3", "u4", "u5"]);
