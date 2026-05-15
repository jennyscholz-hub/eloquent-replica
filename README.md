# Eloquent Case Study — Replica

A pixel-faithful replica of [project-eloquentcasestudy.magicpatterns.app](https://project-eloquentcasestudy.magicpatterns.app/) built for the Eloquent AI take-home (Part B).

The first 5 client rows (`u1`–`u5`) navigate to an editable detail view. Saving recomputes all KPI tiles in real time and persists the edits to `localStorage`.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** + **TypeScript**
- **Tailwind v4**
- No backend — state lives in a `TransactionsProvider` context, mirrored to `localStorage`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Architecture

| Path | Role |
| --- | --- |
| `src/lib/seed.ts` | Default 15 client rows transcribed from the reference. `EDITABLE_IDS` gates which rows are clickable. |
| `src/lib/kpis.ts` | Pure KPI functions (`avgCustomerLtv`, `enterpriseRevenuePct`, `churnRiskHighValue`). Unit-testable, framework-free. |
| `src/components/TransactionsProvider.tsx` | Client context exposing `rows`, `updateRow(id, patch)`, `reset()`. Persists every mutation to `localStorage`. |
| `src/components/Sidebar.tsx` | KPI tiles. Re-reads context on every change so KPIs are always live. |
| `src/components/Dashboard.tsx` | Client table with pagination. Rows in `EDITABLE_IDS` route to `/transactions/[id]`. |
| `src/components/DetailForm.tsx` | Read view + Edit toggle on Financial Overview. Save commits to provider and returns to `/`. |
| `src/app/transactions/[id]/page.tsx` | Async server component that awaits `params` (Next 16 convention) and renders `DetailForm`. |

KPI formulas are verified against the reference values in `../reference/formulas.md`.

## Verification

- Dashboard KPIs match the reference exactly: `$17,722` / `95.5%` / `7`.
- Edit row 1 (Acme Corp) Lifetime Value `45,248 → 100,000` → Avg LTV recomputes to `$21,372`, Enterprise Revenue to `96.3%`.
- Rows 6–15 are inert (no pointer cursor, no chevron, no nav).
- Refresh persists edits via `localStorage`. Clear with `localStorage.clear()` in DevTools to reset.

## Notes & decisions

- The reference allows every row to navigate. The brief restricts clickability to the first five, so the replica enforces that explicitly via `EDITABLE_IDS` (cleaner than relying on row index, and decoupled from sort order if it's added later).
- `Status`, `Email`, and `Joined` are intentionally read-only — only fields the reference exposes as editable can be changed.
- KPIs are pure functions of the current row array; nothing is memoized. With 15 rows the recompute is free, and skipping caching keeps the data flow auditable.
