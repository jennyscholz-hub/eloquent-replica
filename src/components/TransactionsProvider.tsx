"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Client } from "@/lib/types";
import { SEED } from "@/lib/seed";

const STORAGE_KEY = "eloquent-replica:clients:v1";

type Ctx = {
  rows: Client[];
  hydrated: boolean;
  getRow: (id: string) => Client | undefined;
  updateRow: (id: string, patch: Partial<Client>) => void;
  reset: () => void;
};

const TransactionsContext = createContext<Ctx | null>(null);

export function TransactionsProvider({ children }: { children: React.ReactNode }) {
  const [rows, setRows] = useState<Client[]>(SEED);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Client[];
        if (Array.isArray(parsed) && parsed.length === SEED.length) {
          setRows(parsed);
        }
      }
    } catch {
      // ignore parse errors; fall back to seed
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((next: Client[]) => {
    setRows(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage may be unavailable in private mode; ignore
    }
  }, []);

  const updateRow = useCallback(
    (id: string, patch: Partial<Client>) => {
      persist(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
    },
    [rows, persist],
  );

  const getRow = useCallback((id: string) => rows.find((r) => r.id === id), [rows]);

  const reset = useCallback(() => persist(SEED), [persist]);

  return (
    <TransactionsContext.Provider value={{ rows, hydrated, getRow, updateRow, reset }}>
      {children}
    </TransactionsContext.Provider>
  );
}

export function useTransactions(): Ctx {
  const ctx = useContext(TransactionsContext);
  if (!ctx) throw new Error("useTransactions must be used inside TransactionsProvider");
  return ctx;
}
