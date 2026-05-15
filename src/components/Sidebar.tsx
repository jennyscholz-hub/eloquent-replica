"use client";

import { useTransactions } from "./TransactionsProvider";
import { avgCustomerLtv, churnRiskHighValue, enterpriseRevenuePct } from "@/lib/kpis";
import { AlertIcon, ChartIcon, DollarSignIcon } from "./icons";

export function Sidebar() {
  const { rows } = useTransactions();
  const ltv = avgCustomerLtv(rows);
  const enterprisePct = enterpriseRevenuePct(rows);
  const churn = churnRiskHighValue(rows);

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-[280px] lg:w-[300px] bg-[#F9F6F0] border-r border-gray-200 flex-col z-40">
      <div className="p-5 flex-1 overflow-y-auto flex flex-col">
        <div className="flex items-center mb-6">
          <div className="w-8 h-8 bg-[#F9F6F0] rounded-lg flex items-center justify-center mr-3">
            <ChartIcon className="w-4 h-4 text-[#57288F]" />
          </div>
          <h2 className="text-lg font-bold text-gray-900">Key Metrics</h2>
        </div>

        <div className="space-y-4">
          <KpiTile
            icon={<DollarSignIcon className="text-[#57288F]" />}
            label="Avg Customer LTV"
            value={ltv.toLocaleString("en-US")}
            valuePrefix="$"
            caption="Average lifetime value per customer"
          />
          <KpiTile
            icon={<ChartIcon className="text-[#57288F]" />}
            label="Enterprise Revenue"
            value={`${enterprisePct.toFixed(1)}%`}
            caption="Share of total transaction volume"
          />
          <KpiTile
            icon={<AlertIcon className="text-[#57288F]" />}
            label="Churn Risk (High Value)"
            value={String(churn)}
            caption="Enterprise/SME > 60 days"
          />
        </div>

      </div>
    </aside>
  );
}

function KpiTile({
  icon,
  label,
  value,
  valuePrefix,
  caption,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valuePrefix?: string;
  caption: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100/50 shadow-sm p-6 flex flex-col hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 bg-[#F9F6F0] rounded-lg">{icon}</div>
      </div>
      <div className="mt-auto">
        <h3 className="text-xs font-medium text-gray-500 mb-1.5">{label}</h3>
        <div className="flex items-baseline mb-1.5">
          {valuePrefix ? (
            <span className="text-lg font-semibold text-[#57288F] mr-0.5">{valuePrefix}</span>
          ) : null}
          <span className="text-2xl font-bold text-[#57288F]">{value}</span>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">{caption}</p>
      </div>
    </div>
  );
}
