export type Segment = "Enterprise" | "SME" | "Startup" | "Individual";
export type Status = "Active" | "Inactive";

export type Client = {
  id: string;
  name: string;
  email: string;
  segment: Segment;
  status: Status;
  startDate: string; // ISO yyyy-mm-dd
  totalSpent: number;
  transactions: number;
  lastActive: string; // ISO yyyy-mm-dd
};
