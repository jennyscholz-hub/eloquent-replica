import type { Client } from "./types";

const DAY_MS = 86_400_000;

export function avgCustomerLtv(rows: Client[]): number {
  if (rows.length === 0) return 0;
  const sum = rows.reduce((acc, r) => acc + r.totalSpent, 0);
  return Math.round(sum / rows.length);
}

export function enterpriseRevenuePct(rows: Client[]): number {
  const total = rows.reduce((acc, r) => acc + r.totalSpent, 0);
  if (total === 0) return 0;
  const enterprise = rows
    .filter((r) => r.segment === "Enterprise")
    .reduce((acc, r) => acc + r.totalSpent, 0);
  return Math.round((enterprise / total) * 1000) / 10;
}

export function churnRiskHighValue(rows: Client[], today: Date = new Date()): number {
  const cutoff = today.getTime() - 60 * DAY_MS;
  return rows.filter((r) => {
    if (r.segment !== "Enterprise" && r.segment !== "SME") return false;
    if (r.status !== "Active") return false;
    return new Date(r.lastActive).getTime() < cutoff;
  }).length;
}
