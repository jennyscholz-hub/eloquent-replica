"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTransactions } from "./TransactionsProvider";
import {
  ArrowLeft,
  BuildingIcon,
  CalendarIcon,
  CreditCardIcon,
  EditIcon,
  MailIcon,
  SaveIcon,
  XIcon,
} from "./icons";
import type { Segment } from "@/lib/types";
import { fmtShortDate, fmtUSD } from "@/lib/format";
import { EDITABLE_IDS } from "@/lib/seed";

export function DetailForm({ id }: { id: string }) {
  const router = useRouter();
  const { getRow, updateRow, hydrated } = useTransactions();
  const row = getRow(id);

  const [segment, setSegment] = useState<Segment | undefined>(row?.segment);
  const [editingFin, setEditingFin] = useState(false);
  const [ltv, setLtv] = useState<number>(row?.totalSpent ?? 0);
  const [tx, setTx] = useState<number>(row?.transactions ?? 0);
  const [lastActive, setLastActive] = useState<string>(row?.lastActive ?? "");

  useEffect(() => {
    if (row) {
      setSegment(row.segment);
      setLtv(row.totalSpent);
      setTx(row.transactions);
      setLastActive(row.lastActive);
    }
  }, [row?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!hydrated) return <div />;

  if (!row || !EDITABLE_IDS.has(id)) {
    return (
      <div>
        <BackButton onClick={() => router.push("/")} />
        <p className="mt-6 text-gray-500">Client not found or not editable.</p>
      </div>
    );
  }

  const save = () => {
    updateRow(id, {
      segment: segment ?? row.segment,
      totalSpent: Number(ltv) || 0,
      transactions: Number(tx) || 0,
      lastActive,
    });
    router.push("/");
  };

  return (
    <div className="space-y-6">
      <BackButton onClick={() => router.push("/")} />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{row.name}</h1>
          <div className="flex items-center text-sm">
            <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs font-medium mr-3">
              ID: {row.id}
            </span>
            <span className="text-gray-500">Joined {fmtShortDate(row.startDate)}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={save}
          className="inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none px-4 py-2 text-sm bg-[#4CA37D] text-white hover:bg-[#3d8566] shadow-md hover:shadow-lg"
        >
          <SaveIcon className="w-4 h-4 mr-2" />
          Save Changes
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100/50 overflow-hidden p-6 border-l-4 border-l-[#57288F]">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Entity Configuration</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Client Segment</label>
            <select
              value={segment}
              onChange={(e) => setSegment(e.target.value as Segment)}
              className="w-full px-4 py-2.5 rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:border-[#57288F] focus:ring-[#57288F] transition-all"
            >
              <option value="Enterprise">Enterprise</option>
              <option value="SME">SME</option>
              <option value="Startup">Startup</option>
              <option value="Individual">Individual</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <div className="px-4 py-2.5 bg-gray-50 rounded-lg text-gray-600 border border-gray-100 flex items-center justify-between h-[41px]">
              <span>{row.status}</span>
              <span
                className={
                  "inline-block h-2 w-2 rounded-full " +
                  (row.status === "Active" ? "bg-[#15803D]" : "bg-gray-400")
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="text-sm font-medium text-gray-500 mb-4 flex items-center">
            <BuildingIcon className="w-4 h-4 mr-2" />
            Contact Details
          </h3>
          <div>
            <div className="text-xs text-gray-400 mb-1">Email Address</div>
            <div className="text-gray-900 font-medium flex items-center">
              <MailIcon className="w-4 h-4 mr-2 text-gray-400" />
              {row.email}
            </div>
          </div>
        </Card>

        <Card className={editingFin ? "ring-2 ring-[#57288F] ring-offset-0" : ""}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 flex items-center">
              <CreditCardIcon className="w-4 h-4 mr-2" />
              Financial Overview
            </h3>
            {editingFin ? (
              <button
                type="button"
                onClick={() => {
                  setLtv(row.totalSpent);
                  setTx(row.transactions);
                  setLastActive(row.lastActive);
                  setEditingFin(false);
                }}
                className="inline-flex items-center justify-center font-medium transition-all px-2 py-1 text-xs text-gray-600 hover:text-gray-800"
              >
                <XIcon className="w-3 h-3 mr-1" />
                Cancel
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setEditingFin(true)}
                className="inline-flex items-center justify-center font-medium transition-all px-2 py-1 text-xs text-gray-600 hover:text-[#57288F]"
              >
                <EditIcon className="w-3 h-3 mr-1" />
                Edit
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-gray-400 mb-1">Lifetime Value</div>
              {editingFin ? (
                <div className="flex items-center gap-1 rounded-lg bg-gray-50 border border-gray-200 px-3 py-2 focus-within:bg-white focus-within:border-[#57288F]">
                  <span className="text-[#57288F] font-bold text-lg">$</span>
                  <input
                    type="number"
                    value={ltv}
                    onChange={(e) => setLtv(Number(e.target.value))}
                    className="w-full bg-transparent text-[#57288F] font-bold text-lg outline-none"
                  />
                </div>
              ) : (
                <div className="text-xl font-bold text-[#57288F]">{fmtUSD(row.totalSpent)}</div>
              )}
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">Total Transactions</div>
              {editingFin ? (
                <input
                  type="number"
                  value={tx}
                  onChange={(e) => setTx(Number(e.target.value))}
                  className="w-full rounded-lg bg-gray-50 border border-gray-200 px-3 py-2 text-lg font-bold text-gray-900 outline-none focus:bg-white focus:border-[#57288F]"
                />
              ) : (
                <div className="text-xl font-bold text-gray-900">{row.transactions}</div>
              )}
            </div>
            <div className="col-span-2">
              <div className="text-xs text-gray-400 mb-1">Last Activity</div>
              {editingFin ? (
                <input
                  type="date"
                  value={lastActive}
                  onChange={(e) => setLastActive(e.target.value)}
                  className="w-full rounded-lg bg-gray-50 border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:bg-white focus:border-[#57288F]"
                />
              ) : (
                <div className="text-sm font-medium text-gray-700 flex items-center mt-1">
                  <CalendarIcon className="w-4 h-4 mr-1.5 text-gray-400" />
                  {fmtShortDate(row.lastActive)}
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center text-gray-500 hover:text-[#57288F] transition-colors group"
    >
      <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-0.5 transition-transform" />
      Back to Dashboard
    </button>
  );
}

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100/50 overflow-hidden p-6 ${className}`}
    >
      {children}
    </div>
  );
}
