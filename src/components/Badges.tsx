import type { Segment, Status } from "@/lib/types";

const SEGMENT_STYLES: Record<Segment, string> = {
  Enterprise: "bg-[#F3E8FF] text-[#6B21A8]",
  SME: "bg-[#DBEAFE] text-[#1E40AF]",
  Startup: "bg-[#F3F4F6] text-[#1F2937]",
  Individual: "bg-[#F3F4F6] text-[#1F2937]",
};

const STATUS_STYLES: Record<Status, string> = {
  Active: "bg-[#F0FDF4] text-[#15803D]",
  Inactive: "bg-[#F9FAFB] text-[#4B5563]",
};

const BASE = "inline-flex items-center rounded-full px-[10px] py-[2px] text-xs font-medium";

export function SegmentBadge({ value }: { value: Segment }) {
  return <span className={`${BASE} ${SEGMENT_STYLES[value]}`}>{value}</span>;
}

const STATUS_DOT: Record<Status, string> = {
  Active: "bg-[#15803D]",
  Inactive: "bg-[#9CA3AF]",
};

export function StatusBadge({ value }: { value: Status }) {
  return (
    <span className={`${BASE} ${STATUS_STYLES[value]} gap-1.5`}>
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${STATUS_DOT[value]}`} />
      {value}
    </span>
  );
}
