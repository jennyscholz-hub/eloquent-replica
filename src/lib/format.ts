export const fmtUSD = (n: number): string =>
  `$${n.toLocaleString("en-US")}`;

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2023-01-14" -> "Jan 14, 2023"
export function fmtStartDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS_SHORT[m - 1]} ${d}, ${y}`;
}

// "2026-03-03" -> "3/3/2026"
export function fmtShortDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${m}/${d}/${y}`;
}
