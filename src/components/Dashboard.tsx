"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useTransactions } from "./TransactionsProvider";
import { SegmentBadge, StatusBadge } from "./Badges";
import { ChevronLeft, ChevronRight } from "./icons";
import { fmtShortDate, fmtStartDate, fmtUSD } from "@/lib/format";
import { EDITABLE_IDS } from "@/lib/seed";

const PAGE_SIZE = 8;

export function Dashboard() {
  const { rows } = useTransactions();
  const [page, setPage] = useState(1);
  const router = useRouter();

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const pageRows = useMemo(
    () => rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [rows, page],
  );
  const firstIdx = rows.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastIdx = Math.min(rows.length, page * PAGE_SIZE);

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold text-[#111827]">Eloquent Case Study</h1>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#111827]">Client Entities</h2>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100/50 overflow-hidden">
          <div className="overflow-x-auto" data-table-scroll>
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F9F6F0] text-gray-600 font-medium border-y border-gray-200">
                <tr>
                  <Th>Client Name</Th>
                  <Th>Segment</Th>
                  <Th>Status</Th>
                  <Th>Start Date</Th>
                  <Th align="right">Total Spent</Th>
                  <Th align="right">Transactions</Th>
                  <Th>Last Active</Th>
                  <th className="px-6 py-4" aria-label="" />
                </tr>
              </thead>
              <tbody>
                {pageRows.map((r) => {
                  const editable = EDITABLE_IDS.has(r.id);
                  return (
                    <tr
                      key={r.id}
                      onClick={() => editable && router.push(`/transactions/${r.id}`)}
                      className={
                        "transition-colors " +
                        (editable ? "cursor-pointer hover:bg-gray-50/50" : "")
                      }
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{r.name}</div>
                        <div className="text-xs text-gray-500">{r.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <SegmentBadge value={r.segment} />
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge value={r.status} />
                      </td>
                      <td className="px-6 py-4 text-gray-600">{fmtStartDate(r.startDate)}</td>
                      <td className="px-6 py-4 text-right font-medium text-gray-900">
                        {fmtUSD(r.totalSpent)}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-600">{r.transactions}</td>
                      <td className="px-6 py-4 text-gray-600">{fmtShortDate(r.lastActive)}</td>
                      <td className="px-6 py-4 text-right text-gray-300">
                        {editable ? (
                          <Link
                            href={`/transactions/${r.id}`}
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${r.name}`}
                            className="hover:text-[#57288F]"
                          >
                            <ChevronRight />
                          </Link>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center justify-between px-2 text-sm text-gray-500">
          <span>
            Showing {firstIdx}-{lastIdx} of {rows.length} entities
          </span>
          <div className="flex items-center gap-1">
            <PagerBtn disabled={page <= 1} onClick={() => setPage(page - 1)} aria="Previous page">
              <ChevronLeft />
            </PagerBtn>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={
                    "min-w-[2.5rem] px-3 py-2 rounded-lg text-sm font-medium transition-all " +
                    (n === page
                      ? "bg-[#57288F] text-white shadow-md"
                      : "bg-white text-gray-600 shadow-sm border border-gray-100 hover:bg-gray-50 hover:shadow-md")
                  }
                >
                  {n}
                </button>
              ))}
            </div>
            <PagerBtn
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              aria="Next page"
            >
              <ChevronRight />
            </PagerBtn>
          </div>
        </div>
      </div>
    </section>
  );
}

function Th({ children, align }: { children: React.ReactNode; align?: "right" }) {
  return (
    <th className={`px-6 py-4 font-medium text-sm ${align === "right" ? "text-right" : ""}`}>
      {children}
    </th>
  );
}

function PagerBtn({
  children,
  disabled,
  onClick,
  aria,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
  aria: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={aria}
      className="p-2 rounded-lg bg-white shadow-sm border border-gray-100 text-gray-600 hover:bg-gray-50 hover:shadow-md transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:shadow-sm flex items-center justify-center"
    >
      {children}
    </button>
  );
}
